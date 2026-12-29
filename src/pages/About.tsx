import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ease, Reveal } from '../components/Motion'
import { AcademicTimeline } from '../components/AcademicTimeline'
import { Portrait } from '../components/Portrait'
import { CvButton, PageHeader, SectionTitle, TextLink } from '../components/Ui'
import { about, experience, projects, skills } from '../data/portfolioData'

function SkillExplorer() {
  const [group, setGroup] = useState(skills[0].id)
  const [picked, setPicked] = useState<string | null>(null)
  const current = skills.find((s) => s.id === group)!
  const uses = (item: string) => projects.filter((p) => p.stack.includes(item))
  const related = picked ? uses(picked) : projects.filter((p) => current.items.some((i) => p.stack.includes(i)))

  return (
    <div className="card grid overflow-hidden md:grid-cols-[17rem_1fr]">
      <div role="group" aria-label="Catégories de technologies" className="flex flex-wrap gap-1 border-b border-line p-3 md:flex-col md:border-r md:border-b-0">
        {skills.map(({ id, label, icon: Icon }) => {
          const on = id === group
          return (
            <button key={id} type="button" aria-pressed={on} onClick={() => { setGroup(id); setPicked(null) }}
              className={`relative flex min-h-11 items-center gap-3 rounded-lg px-3.5 text-left text-[15px] font-medium transition-colors ${on ? 'text-white' : 'text-muted hover:text-ink'}`}>
              {on && <motion.span layoutId="skill-group" className="absolute inset-0 rounded-lg bg-button" transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }} />}
              <Icon size={18} aria-hidden className="relative" /><span className="relative">{label}</span>
            </button>
          )
        })}
      </div>
      <div className="min-h-88 p-5 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={group} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease }}>
            <h3 className="text-xl font-bold">{current.label}</h3>
            <p className="mt-1.5 text-muted">{current.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {current.items.map((item) => {
                const count = uses(item).length
                return (
                  <li key={item}>
                    {count ? (
                      <button type="button" aria-pressed={picked === item} onClick={() => setPicked(picked === item ? null : item)}
                        className={`min-h-11 rounded-md px-3 font-mono text-sm transition-colors ${picked === item ? 'bg-button text-white' : 'bg-raised hover:text-accent'}`}>
                        {item}
                      </button>
                    ) : (
                      <span className="inline-flex min-h-11 items-center rounded-md px-3 font-mono text-sm text-muted shadow-[inset_0_0_0_1px_var(--line)]">{item}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </AnimatePresence>
        {related.length > 0 && (
          <div className="mt-8 border-t border-line pt-5" aria-live="polite">
            <p className="text-muted">{picked ? `J’ai utilisé ${picked} dans` : 'Appliqué dans'}</p>
            <ul className="mt-1 flex flex-wrap gap-x-5">
              {related.map((p) => (
                <li key={p.slug}><Link to={`/projects/${p.slug}`} className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline">{p.shortTitle ?? p.title}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

interface Step { title: string; place: string; period: string; details: string[]; projectSlug?: string }

function Track({ title, items }: { title: string; items: Step[] }) {
  return (
    <section>
      <SectionTitle title={title} />
      <ol className="relative border-l border-line">
        {items.map((s, i) => (
          <li key={s.title} className="relative pb-9 pl-7 last:pb-0">
            <span aria-hidden="true" className={`absolute top-2 -left-[5.5px] h-2.5 w-2.5 rotate-45 ${i === 0 ? 'bg-accent' : 'bg-bg shadow-[inset_0_0_0_1.5px_var(--accent)]'}`} />
            <Reveal delay={i * 0.06}>
              <p className="font-mono text-[13px] text-accent">{s.period}</p>
              <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
              <p className="text-muted">{s.place}</p>
              {s.details.map((d) => <p key={d} className="mt-1.5">{d}</p>)}
              {s.projectSlug && <TextLink to={`/projects/${s.projectSlug}`}>Voir le projet</TextLink>}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHeader title="Entre code et gestion" />
      <div className="wrap-page">
        <div className="grid items-center gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div className="max-w-3xl space-y-5 text-[17px] sm:text-lg">
            {about.intro.map((p) => <p key={p}>{p}</p>)}
            <div className="pt-2"><CvButton className="max-sm:w-full" /></div>
          </div>
          <div className="px-5"><Portrait className="mx-auto w-full max-w-xs lg:max-w-none" /></div>
        </div>

        <section className="mt-16 border-y border-line py-11 sm:mt-20 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Reveal>
              <h2 className="text-lg font-semibold text-accent">{about.vision.title}</h2>
              <p className="display mt-3 text-[clamp(1.6rem,3.4vw,2.3rem)] leading-tight">{about.vision.statement}</p>
            </Reveal>
            <dl className="space-y-6">
              {about.vision.principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <dt className="text-lg font-bold">{p.title}</dt>
                  <dd className="mt-1 text-muted">{p.text}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="mt-16 sm:mt-20">
          <SectionTitle title="Mon parcours scolaire" />
          <AcademicTimeline />
        </section>

        <div className="mt-18 sm:mt-24"><Track title="Expérience" items={experience} /></div>

        <section className="mt-18 sm:mt-24">
          <SectionTitle title="Ma stack technique" />
          <p className="-mt-4 mb-7 text-muted">Choisissez une technologie pour voir les projets où je l’ai utilisée.</p>
          <SkillExplorer />
        </section>
      </div>
    </>
  )
}
