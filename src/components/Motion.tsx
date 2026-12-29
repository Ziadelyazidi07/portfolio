import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export const ease = [0.2, 0.8, 0.2, 1] as const

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.45, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, value, { duration: 1.1, ease: 'easeOut', onUpdate: (v) => setShown(Math.round(v)) })
    return () => controls.stop()
  }, [inView, reduced, value])

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{(reduced ? value : shown).toLocaleString('fr-FR')}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
}

export function Typewriter({ phrases }: { phrases: string[] }) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(phrases[0].length)
  const [deleting, setDeleting] = useState(false)
  const phrase = phrases[index]

  useEffect(() => {
    if (reduced) return
    const done = !deleting && length === phrase.length
    const wait = done ? 2200 : deleting ? 22 : 48
    const timer = setTimeout(() => {
      if (done) setDeleting(true)
      else if (deleting && length === 0) {
        setDeleting(false)
        setIndex((i) => (i + 1) % phrases.length)
      } else setLength((l) => l + (deleting ? -1 : 1))
    }, wait)
    return () => clearTimeout(timer)
  }, [deleting, length, phrase, phrases.length, reduced])

  return (
    <>
      <span className="sr-only">{phrases.join(' ')}</span>
      <span aria-hidden="true" className="text-accent">
        {phrase.slice(0, length)}
        {!reduced && <span className="caret ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.14em] bg-accent" />}
      </span>
    </>
  )
}
