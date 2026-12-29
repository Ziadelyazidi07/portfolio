import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Lightbox, type Slide } from '../components/Lightbox'
import { trackPointer } from '../components/Card'
import { ease } from '../components/Motion'
import { Filters, PageHeader } from '../components/Ui'
import { Placeholder } from '../components/Visual'
import { albums, galleryCategories, profile, type GalleryCategory } from '../data/portfolioData'
import { useFilter } from '../hooks/useFilter'
import { captionFor, matchesKey, photos, photosFor } from '../lib/media'

type Album = (typeof albums)[number]
interface Tile { id: string; title: string; category?: GalleryCategory; ratio: number; slide?: Slide; album?: Album }

/** Une photo va dans l'album dont la clé est la plus précise (« rotaract-eheim » avant « rotaract »). */
function artTiles(a: Album): Tile[] {
  const art = photosFor(a.imageKey).filter((p) => p.placeholder)
  const base = { id: a.imageKey, title: a.title, category: a.category, album: a }
  return art.map((p) => ({ ...base, id: p.src, title: captionFor(p, a.imageKey, a.title), ratio: p.width / p.height, slide: { ...p, caption: `${captionFor(p, a.imageKey, a.title)} (illustration)` } }))
}

function buildTiles(): Tile[] {
  const byAlbum = new Map<Album | null, Tile[]>()
  const ranked = [...albums].sort((a, b) => b.imageKey.length - a.imageKey.length)
  for (const photo of photos) {
    if (matchesKey(photo, profile.imageKey)) continue
    const album = ranked.find((a) => matchesKey(photo, a.imageKey)) ?? null
    const caption = album ? captionFor(photo, album.imageKey, album.title) : photo.slug.replace(/-/g, ' ')
    const tile: Tile = { id: photo.src, title: caption, category: album?.category, ratio: photo.width / photo.height, slide: { ...photo, caption } }
    byAlbum.set(album, [...(byAlbum.get(album) ?? []), tile])
  }
  const groups = albums.map((a) => {
    const own = [...(byAlbum.get(a) ?? []), ...artTiles(a)]
    return own.length ? own : [{ id: a.imageKey, title: a.title, category: a.category, ratio: a.ratio, album: a }]
  })
  // Un élément de chaque album à tour de rôle, pour ne pas ouvrir sur dix photos du même sujet.
  const queue = [...groups, byAlbum.get(null) ?? []]
  const mixed: Tile[] = []
  for (let i = 0; queue.some((g) => i < g.length); i++) for (const g of queue) if (g[i]) mixed.push(g[i])
  return mixed
}

const tiles = buildTiles()
const ids = galleryCategories.map((c) => c.id)
const counts: Record<string, number> = { tous: tiles.length }
for (const id of ids) counts[id] = tiles.filter((t) => t.category === id).length

function useColumns() {
  const read = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 560 ? 2 : 1)
  const [n, setN] = useState(read)
  useEffect(() => {
    const update = () => setN(read())
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return n
}

export default function Gallery() {
  const [active, setActive] = useFilter(ids)
  const [open, setOpen] = useState<number | null>(null)
  const n = useColumns()
  const shown = useMemo(() => (active === 'tous' ? tiles : tiles.filter((t) => t.category === active)), [active])
  const slides = useMemo(() => shown.flatMap((t) => (t.slide ? [t.slide] : [])), [shown])

  const columns = useMemo(() => {
    const cols = Array.from({ length: n }, () => ({ height: 0, tiles: [] as Tile[] }))
    for (const t of shown) {
      const target = cols.reduce((a, b) => (b.height < a.height - 0.01 ? b : a))
      target.tiles.push(t)
      target.height += 1 / t.ratio + 0.05
    }
    return cols
  }, [shown, n])

  return (
    <>
      <PageHeader title="Galerie">Projets, hackathons, Rotary et vie étudiante en images.</PageHeader>
      <div className="wrap-page">
        <Filters label="Filtrer la galerie" options={galleryCategories} active={active} onChange={setActive} counts={counts} />
        <h2 className="sr-only">Photos</h2>
        <motion.div key={active} className="mt-9 flex gap-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
          {columns.map((col, c) => (
            <ul key={c} className="flex min-w-0 flex-1 flex-col gap-5">
              {col.tiles.map((t) => (
                <li key={t.id}>
                  {t.slide ? (
                    <button type="button" onClick={() => setOpen(slides.indexOf(t.slide!))} aria-label={`Agrandir : ${t.title}`} onPointerMove={trackPointer}
                      className="group card lift block w-full overflow-hidden" style={{ aspectRatio: t.ratio }}>
                      <img src={t.slide.src} width={t.slide.width} height={t.slide.height} alt="" loading="lazy" className="h-full w-full object-cover" />
                      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#050a18]/90 to-transparent px-4 pt-12 pb-3 text-left text-[15px] leading-snug font-semibold text-white opacity-0 sm:px-5 sm:pb-4 [@media(hover:none)]:opacity-100 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">{t.title}</span>
                    </button>
                  ) : (
                    <figure className="card overflow-hidden">
                      <div style={{ aspectRatio: t.ratio }}><Placeholder motif={t.album!.motif} icon={t.album!.icon} warm={t.category === 'rotary' || t.category === 'bde'} hint={t.album!.imageKey} /></div>
                      <figcaption className="px-5 py-3.5"><span className="font-semibold">{t.title}</span> <span className="text-sm text-muted">Photos à venir</span></figcaption>
                    </figure>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
      <Lightbox slides={slides} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  )
}
