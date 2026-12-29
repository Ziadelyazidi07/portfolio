import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import type { Plugin } from 'vite'

/**
 * Scanne public/images/ et public/cv/ et expose leur contenu à l'application
 * via `virtual:portfolio-media`. Ajouter une photo = déposer un fichier, rien d'autre.
 *
 * Au build, les photos copiées dans dist/ sont aussi redimensionnées, recompressées et
 * débarrassées de leurs métadonnées (dont la position GPS). Les originaux ne sont pas modifiés.
 */
const VIRTUAL_ID = 'virtual:portfolio-media'
const RESOLVED_ID = '\0' + VIRTUAL_ID
const RASTER = /\.(jpe?g|png|webp|avif)$/i
/** Les SVG servent d'illustrations provisoires : ils s'effacent dès qu'une photo du même nom existe. */
const VECTOR = /\.svg$/i
const MAX_SIDE = 1800

async function walk(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => [])
  const files = await Promise.all(
    entries.map((e) => {
      const full = path.join(dir, e.name)
      return e.isDirectory() ? walk(full) : Promise.resolve([full])
    }),
  )
  return files.flat()
}

const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function portfolioMedia(): Plugin {
  let publicDir = ''
  let outDir = ''

  async function scan(warn: (msg: string) => void) {
    const root = path.join(publicDir, 'images')
    const images = []
    for (const file of await walk(root)) {
      const rel = path.relative(root, file).split(path.sep).join('/')
      if (!RASTER.test(rel) && !VECTOR.test(rel)) {
        if (/\.(heic|heif|tiff?|raw|cr2)$/i.test(rel))
          warn(`public/images/${rel} ignorée : format non lisible par les navigateurs, exporte-la en JPG.`)
        continue
      }
      try {
        const { autoOrient } = await sharp(file).metadata()
        images.push({
          slug: slugify(rel.replace(/\.[^.]+$/, '')),
          path: 'images/' + rel.split('/').map(encodeURIComponent).join('/'),
          width: autoOrient.width,
          height: autoOrient.height,
          placeholder: VECTOR.test(rel),
        })
      } catch {
        warn(`public/images/${rel} ignorée : fichier image illisible.`)
      }
    }
    images.sort((a, b) => a.slug.localeCompare(b.slug, 'fr', { numeric: true }))

    const cvFiles = (await walk(path.join(publicDir, 'cv'))).map((f) => path.basename(f)).filter((f) => /\.pdf$/i.test(f))
    return { images, cvFiles }
  }

  return {
    name: 'portfolio-media',
    configResolved(config) {
      publicDir = config.publicDir
      outDir = path.resolve(config.root, config.build.outDir)
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined
    },
    async load(id) {
      if (id !== RESOLVED_ID) return
      const { images, cvFiles } = await scan((m) => this.warn(m))
      return `export const images = ${JSON.stringify(images)}\nexport const cvFiles = ${JSON.stringify(cvFiles)}`
    },
    configureServer(server) {
      const refresh = (file: string) => {
        const inside = ['images', 'cv'].some((d) => file.startsWith(path.join(publicDir, d) + path.sep))
        if (!inside) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh).on('change', refresh)
    },
    async closeBundle() {
      for (const file of await walk(path.join(outDir, 'images'))) {
        if (!RASTER.test(file)) continue
        try {
          const input = await fs.readFile(file)
          const image = sharp(input)
            .autoOrient()
            .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
          const ext = path.extname(file).toLowerCase()
          if (ext === '.png') image.png({ compressionLevel: 9, palette: true, quality: 90 })
          else if (ext === '.webp') image.webp({ quality: 80 })
          else if (ext === '.avif') image.avif({ quality: 55 })
          else image.jpeg({ quality: 80, mozjpeg: true })
          await fs.writeFile(file, await image.toBuffer())
        } catch (e) {
          // On ne publie jamais une photo dont les métadonnées n'ont pas pu être retirées.
          throw new Error(`Optimisation impossible pour ${file}`, { cause: e })
        }
      }
    },
  }
}
