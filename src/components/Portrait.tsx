import { motion } from 'framer-motion'
import { profile } from '../data/portfolioData'
import { photosFor } from '../lib/media'
import { ease } from './Motion'

const name = `${profile.firstName} ${profile.lastName}`

/** Portrait avec bordure dégradée et halo. Fichier : public/images/profile.jpg. */
export function Portrait({ delay = 0.15, className = '' }: { delay?: number; className?: string }) {
  const photo = photosFor(profile.imageKey)[0]
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay, ease }} className={`relative isolate ${className}`}>
      <div aria-hidden="true" className="portrait-halo" />
      <svg viewBox="0 0 400 480" fill="none" stroke="currentColor" aria-hidden="true" className="absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] text-accent" preserveAspectRatio="none">
        {['M2 46V2h44', 'M354 2h44v44', 'M398 434v44h-44', 'M46 478H2v-44'].map((d, i) => (
          <motion.path key={d} d={d} strokeWidth="2" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: delay + 0.35 + i * 0.1, ease }} />
        ))}
      </svg>
      <div className="portrait-frame aspect-[4/5]">
        {photo
          ? <img src={photo.src} width={photo.width} height={photo.height} alt={photo.placeholder ? `Avatar illustré de ${name}` : `Portrait de ${name}`} fetchPriority="high" className="h-full w-full rounded-[14px] object-cover object-top" />
          : <div role="img" aria-label={name} className="display grid h-full place-items-center rounded-[14px] bg-solid text-7xl">{profile.firstName[0]}{profile.lastName.split(' ').at(-1)![0]}</div>}
      </div>
    </motion.div>
  )
}
