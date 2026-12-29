import { motion } from 'framer-motion'
import { profile } from '../data/portfolioData'
import { photosFor } from '../lib/media'
import { ease } from './Motion'

const name = `${profile.firstName} ${profile.lastName}`

/** Portrait 4:5 dans un filet fin. Fichier : public/images/profile.jpg. */
export function Portrait({ delay = 0.1, className = '' }: { delay?: number; className?: string }) {
  const photo = photosFor(profile.imageKey)[0]
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay, ease }} className={`aspect-[4/5] overflow-hidden rounded-lg border border-line-strong/60 bg-raised ${className}`}>
      {photo
        ? <img src={photo.src} width={photo.width} height={photo.height} alt={photo.placeholder ? `Avatar illustré de ${name}` : `Portrait de ${name}`} fetchPriority="high" className="h-full w-full object-cover object-top" />
        : <div role="img" aria-label={name} className="display grid h-full place-items-center text-7xl">{profile.firstName[0]}{profile.lastName.split(' ').at(-1)![0]}</div>}
    </motion.div>
  )
}
