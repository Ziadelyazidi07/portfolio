import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { education } from '../data/portfolioData'
import { DevNote } from './DevNote'
import { Reveal } from './Motion'

const heading = 'mb-3 font-bold'

/** Parcours scolaire : la ligne se remplit au défilement. */
export function AcademicTimeline() {
  const track = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  return (
    <ol ref={track} className="relative space-y-8 pl-7 sm:pl-12">
      <li aria-hidden="true" className="absolute inset-y-0 left-1.5 w-px bg-line sm:left-3">
        <motion.div className="h-full w-full origin-top bg-linear-to-b from-accent-2 via-accent to-violet" style={{ scaleY: progress }} />
      </li>
      {education.map((s, i) => (
        <li key={s.title} className="relative">
          <motion.span aria-hidden="true" initial={{ scale: 0, rotate: 0 }} whileInView={{ scale: 1, rotate: 45 }} viewport={{ once: true }} transition={{ type: 'spring', bounce: 0.4, delay: 0.1 }}
            className={`absolute top-8 -left-7 ml-[1.5px] h-2.5 w-2.5 shadow-[0_0_0_5px_var(--bg)] sm:-left-12 sm:ml-[7.5px] ${i === 0 ? 'bg-accent' : 'bg-violet'}`} />
          <Reveal className="card p-5 sm:p-8">
            <p className="font-mono text-sm text-accent">{s.period}</p>
            <h3 className={`mt-1.5 font-bold ${i === 0 ? 'text-2xl sm:text-[1.75rem]' : 'text-xl'}`}>{s.title}</h3>
            <p className="mt-1.5 text-muted">{s.place}</p>
            {s.badges && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.badges.map((b) => <li key={b} className="rounded-md bg-raised px-3 py-1.5 text-[15px] font-medium text-accent">{b}</li>)}
              </ul>
            )}
            <p className="mt-4 max-w-3xl">{s.summary}</p>
            {(s.subjects || s.projects) && (
              <div className="mt-7 grid gap-8 border-t border-line pt-7 md:grid-cols-2 lg:grid-cols-3">
                {s.subjects && (
                  <div>
                    <h4 className={heading}>Matières clés</h4>
                    <ul className="space-y-1.5 text-muted">{s.subjects.map((x) => <li key={x}>{x}</li>)}</ul>
                    {import.meta.env.DEV && s.subjectsToConfirm && <DevNote>Matières à compléter, voir NOTES.local.md</DevNote>}
                  </div>
                )}
                {s.projects && (
                  <div>
                    <h4 className={heading}>Projets académiques</h4>
                    <ul className="-mt-2 space-y-1">
                      {s.projects.map((x) => (
                        <li key={x.slug}>
                          <Link to={`/projects/${x.slug}`} className="inline-flex min-h-11 min-w-11 items-center font-semibold text-accent underline-offset-4 hover:underline">{x.label}</Link>
                          <span className="-mt-1.5 block text-muted">{x.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {s.engagement && (
                  <div>
                    <h4 className={heading}>Engagement en parallèle</h4>
                    <ul className="space-y-2.5">{s.engagement.map((x) => <li key={x} className="border-l-2 border-warm/50 pl-3 text-muted">{x}</li>)}</ul>
                  </div>
                )}
              </div>
            )}
            {!s.projects && s.engagement?.map((x) => <p key={x} className="mt-3 border-l-2 border-warm/50 pl-3 text-muted">{x}</p>)}
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
