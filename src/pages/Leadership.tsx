import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'
import { Card } from '../components/Card'
import { DevNote } from '../components/DevNote'
import { Lightbox, type Slide } from '../components/Lightbox'
import { Counter, ease, Reveal } from '../components/Motion'
import { Filters, PageHeader, SectionTitle } from '../components/Ui'
import { Cover } from '../components/Visual'
import { engagements, eventCategories, leadershipFigures, leadSkills } from '../data/portfolioData'
import { useFilter } from '../hooks/useFilter'
import { captionFor, photosFor } from '../lib/media'

const ids = eventCategories.map((c) => c.id)
const counts: Record<string, number> = { tous: eventCategories.reduce((n, c) => n + c.events.length, 0) }
for (const c of eventCategories) counts[c.id] = c.events.length

function KeyFigures() {
  return (
    <section aria-label="Chiffres clés" className="border-y border-line bg-surface">
      <ul className="wrap-page grid grid-cols-2 lg:grid-cols-4">
        {leadershipFigures.map((f, i) => (
          <li key={f.label} className={`border-line py-6 sm:py-8 ${i % 2 ? 'border-l pl-4 sm:pl-7' : 'pr-3 sm:pr-6'} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-7' : ''}`}>
            <p className="display text-[clamp(2rem,9vw,3.1rem)] leading-none text-warm tabular-nums"><Counter value={f.value} />{f.suffix}</p>
            <p className="mt-2.5 leading-snug font-semibold">{f.label}</p>
            <p className="mt-1 text-[15px] leading-snug text-muted">{f.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Tags({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-1.5">{items.map((t) => <li key={t} className="rounded-md bg-warm/10 px-2.5 py-1 text-sm font-medium text-warm">{t}</li>)}</ul>
}

function EventPortfolio() {
  const [active, setActive] = useFilter(ids)
  const shown = eventCategories.filter((c) => active === 'tous' || c.id === active)
  return (
    <section className="mt-20 sm:mt-24">
      <SectionTitle title="Portefeuille d’événements" />
      <Filters label="Filtrer les événements" options={eventCategories} active={active} onChange={setActive} counts={counts} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={active} className="mt-9 space-y-12" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22, ease }}>
          {shown.map((c) => (
            <section key={c.id} aria-labelledby={`evenements-${c.id}`} className="grid gap-x-10 gap-y-5 border-t border-line pt-6 lg:grid-cols-[15rem_1fr]">
              <h3 id={`evenements-${c.id}`} className="text-xl leading-snug font-bold">{c.title}</h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {c.events.map(({ title, description, facts, icon: Icon }, i) => (
                  <li key={title} className={c.events.length % 2 && i === 0 ? 'sm:col-span-2' : ''}>
                    <Card warm className="flex h-full gap-4 p-5">
                      <Icon size={24} strokeWidth={1.6} aria-hidden className="mt-0.5 shrink-0 text-warm" />
                      <div className="min-w-0">
                        <h4 className="text-lg leading-snug font-bold">{title}</h4>
                        <p className="mt-1.5 text-muted">{description}</p>
                        {facts && <div className="mt-3.5"><Tags items={facts} /></div>}
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}

function LeadSkills() {
  return (
    <section className="mt-20 sm:mt-24">
      <SectionTitle title="Compétences clés de lead & producer" />
      <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        {leadSkills.map(({ title, text, icon: Icon }, i) => (
          <li key={title}>
            <Reveal delay={(i % 2) * 0.08} className="border-t-2 border-warm pt-5">
              <h3 className="flex items-center gap-3 text-lg leading-snug font-bold"><Icon size={22} strokeWidth={1.7} aria-hidden className="shrink-0 text-warm" />{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Leadership() {
  const track = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 65%', 'end 65%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  const [slides, setSlides] = useState<Slide[]>([])
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <PageHeader title="Vie associative & leadership">Du BDE au Rotary, j’ai appris à réunir des gens autour d’un projet, à tenir un calendrier et à passer le relais.</PageHeader>
      <KeyFigures />
      <div className="wrap-page pt-16 sm:pt-20">
        <SectionTitle title="Responsabilités & mandats" />
        <ol ref={track} className="relative space-y-10 pl-7 sm:pl-12">
          <li aria-hidden="true" className="absolute inset-y-0 left-1.5 w-px bg-line sm:left-3">
            <motion.div className="h-full w-full origin-top bg-warm" style={{ scaleY: progress }} />
          </li>
          {engagements.map((e) => {
            const photos = photosFor(e.imageKey)
            const image = <Cover photos={photos} alt={e.organisation} imageKey={e.imageKey} motif={e.motif} icon={e.icon} warm />
            return (
              <li key={e.organisation} className="relative">
                <span aria-hidden="true" className="absolute top-8 -left-7 ml-[1.5px] h-2.5 w-2.5 rotate-45 bg-warm shadow-[0_0_0_5px_var(--bg)] sm:-left-12 sm:ml-[7.5px]" />
                <Reveal>
                  <Card warm className="grid overflow-hidden md:grid-cols-[1fr_1.35fr]">
                    {photos.length ? (
                      <button type="button" aria-label={`Voir les photos : ${e.organisation}`} className="aspect-[16/10] overflow-hidden md:aspect-auto md:max-h-96 md:min-h-60"
                        onClick={() => { setSlides(photos.map((p) => ({ ...p, caption: captionFor(p, e.imageKey, e.organisation) }))); setOpen(0) }}>
                        {image}
                      </button>
                    ) : <div className="aspect-[16/10] md:aspect-auto md:min-h-60">{image}</div>}
                    <div className="flex flex-col justify-center p-5 sm:p-8">
                      <h3 className="text-[1.35rem] leading-snug font-bold sm:text-2xl">{e.organisation}</h3>
                      <p className="mt-1.5 text-lg text-warm">{e.role}</p>
                      {e.period && <p className="mt-1 font-mono text-[13px] text-muted">{e.period}</p>}
                      <DevNote>{e.devNote}</DevNote>
                      <p className="mt-4">{e.description}</p>
                      {e.scope && <div className="mt-4"><Tags items={e.scope} /></div>}
                      {e.highlights && (
                        <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-muted sm:grid-cols-2">
                          {e.highlights.map((h) => <li key={h} className="border-l-2 border-warm/50 pl-3">{h}</li>)}
                        </ul>
                      )}
                    </div>
                  </Card>
                </Reveal>
              </li>
            )
          })}
        </ol>
        <EventPortfolio />
        <LeadSkills />
      </div>
      <Lightbox slides={slides} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  )
}
