import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const shapes = [
  { d: 'M50 4 90 27v46L50 96 10 73V27zM50 4v46m40 23L50 50 10 73', color: 'text-accent', size: 150, x: '87%', y: '16%', spin: 90 },
  { d: 'M50 8 94 88H6zM50 8v80M28 48h44', color: 'text-violet', size: 110, x: '3%', y: '34%', spin: -110 },
  { d: 'M50 4 96 50 50 96 4 50zM50 26 74 50 50 74 26 50z', color: 'text-accent-2', size: 90, x: '91%', y: '64%', spin: 130 },
  { d: 'M50 4 90 27v46L50 96 10 73V27z', color: 'text-violet', size: 64, x: '46%', y: '84%', spin: -80 },
  { d: 'M10 10h80v80H10zM10 10l80 80M90 10 10 90', color: 'text-accent', size: 76, x: '6%', y: '78%', spin: 70 },
]

/** Fond de page : grille de points, halos et formes filaires qui flottent et glissent au défilement. */
export function Backdrop() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -160])
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="dots" /><div className="halo a" /><div className="halo b" /><div className="halo c" />
      <motion.div className="absolute inset-0" style={{ y }}>
        {shapes.map((s, i) => (
          <motion.svg key={s.x} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2"
            className={`absolute opacity-25 ${s.color} ${i % 2 ? 'hidden sm:block' : ''}`} style={{ left: s.x, top: s.y, width: s.size }}
            animate={{ y: [0, -26, 0], rotate: [0, s.spin, 0] }} transition={{ duration: 26 + i * 5, repeat: Infinity, ease: 'easeInOut' }}>
            <path d={s.d} />
          </motion.svg>
        ))}
      </motion.div>
    </div>
  )
}
