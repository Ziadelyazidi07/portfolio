import { cvFiles, images } from 'virtual:portfolio-media'
import { cvVersions, imageCaptions, imagePaths } from '../data/portfolioData'

export interface Photo {
  src: string
  slug: string
  width: number
  height: number
  portrait: boolean
  /** Illustration SVG provisoire, affichée tant qu'aucune photo ne la remplace. */
  placeholder: boolean
}

const all: Photo[] = images.map((i) => ({
  slug: i.slug,
  src: import.meta.env.BASE_URL + i.path,
  width: i.width,
  height: i.height,
  portrait: i.height > i.width * 1.15,
  placeholder: i.placeholder,
}))

/** Vraies photos uniquement, sans les illustrations provisoires. */
export const photos = all.filter((p) => !p.placeholder)

/** Versions du CV ; `url` vaut null tant que le PDF n'est pas dans public/cv/. */
export const cvs = cvVersions.map((v) => ({
  ...v,
  url: cvFiles.includes(v.file) ? `${import.meta.env.BASE_URL}cv/${encodeURIComponent(v.file)}` : null,
}))

export const matchesKey = (photo: Photo, key: string) =>
  photo.slug === key || photo.slug.startsWith(key + '-') || new RegExp(`^${key}\\d`).test(photo.slug)

/** « mizane-2-epargne » → « 2 » ; undefined si le nom n'est pas numéroté. */
const slot = (p: Photo, key: string) => p.slug.slice(key.length).match(/^-(\d+)(-|$)/)?.[1]

/**
 * Chemins imposés dans portfolioData, sinon photos dont le nom commence par la clé.
 * L'illustration sans numéro s'efface dès qu'une photo existe ; une illustration numérotée
 * reste, après les photos, jusqu'à ce qu'une photo portant le même numéro la remplace.
 */
export function photosFor(key: string): Photo[] {
  const forced = (imagePaths[key] ?? []).flatMap((path) => all.find((p) => decodeURI(p.src).endsWith('/images/' + path)) ?? [])
  if (forced.length) return forced
  const found = photos.filter((p) => matchesKey(p, key))
  const taken = new Set(found.map((p) => slot(p, key)))
  const art = all.filter((p) => p.placeholder && (p.slug === key ? !found.length : p.slug.startsWith(key + '-') && slot(p, key) && !taken.has(slot(p, key))))
  return [...found, ...art]
}

/** « neurocare-2-rappel-medicament » → « rappel medicament », pour les légendes. */
export function captionFor(photo: Photo, key: string, fallback: string) {
  if (imageCaptions[photo.slug]) return imageCaptions[photo.slug]
  const rest = photo.slug.slice(key.length).replace(/^[-\d]+/, '').replace(/-/g, ' ').trim()
  return rest ? `${fallback}, ${rest}` : fallback
}
