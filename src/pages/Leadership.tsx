import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Lightbox, type Slide } from '../components/Lightbox'
import { Counter, ease, Reveal } from '../components/Motion'
import { PageHeader, SectionTitle } from '../components/Ui'
import { Cover } from '../components/Visual'
import { engagements, leadershipFigures, leadSkills, type Engagement, type EventItem } from '../data/portfolioData'
import { captionFor, photosFor } from '../lib/media'

function KeyFigures() {
  return (
    <section aria-label="Chiffres clés" className="border-y border-line bg-surface">
      <ul className="wrap-page grid grid-cols-2 lg:grid-cols-4">
        {leadershipFigures.map((f, i) => (
          <li key={f.label} className={`border-line py-6 sm:py-8 ${i % 2 ? 'border-l pl-4 sm:pl-7' : 'pr-3 sm:pr-6'} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-7' : ''}`}>
            <p className="display text-[clamp(2rem,9vw,3.1rem)] leading-none tabular-nums"><Counter value={f.value} />{f.suffix}</p>
            <p className="mt-2.5 leading-snug font-semibold">{f.label}</p>
            <p className="mt-1 text-[15px] leading-snug text-muted">{f.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Tags({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-1.5">{items.map((t) => <li key={t} className="rounded-md bg-raised px-2.5 py-1 text-sm font-medium text-muted">{t}</li>)}</ul>
}

function Status({ value }: { value: Engagement['statut'] }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${value === 'Actuel' ? 'bg-accent' : 'shadow-[inset_0_0_0_1.5px_var(--line-strong)]'}`} />{value}
    </span>
  )
}

/** Liste des responsabilités : onglets au clavier (flèches, Début, Fin), bande tactile sur mobile. */
function Picker({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  const list = useRef<HTMLDivElement>(null)

  // Garde la carte choisie visible dans la bande, sans faire défiler la page.
  useEffect(() => {
    const box = list.current
    const card = box?.querySelector<HTMLElement>('[aria-selected=true]')
    if (!box || !card || box.scrollWidth <= box.clientWidth) return
    const left = box.scrollLeft + card.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - card.offsetWidth) / 2
    box.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, [active])

  const onKeyDown = (event: KeyboardEvent) => {
    const i = engagements.findIndex((e) => e.id === active)
    const last = engagements.length - 1
    const next = { ArrowDown: i === last ? 0 : i + 1, ArrowRight: i === last ? 0 : i + 1, ArrowUp: i ? i - 1 : last, ArrowLeft: i ? i - 1 : last, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    onSelect(engagements[next].id)
    list.current?.querySelectorAll('button')[next].focus({ preventScroll: true })
  }

  return (
    <div ref={list} role="tablist" aria-label="Responsabilités" onKeyDown={onKeyDown} className="mandats lg:sticky lg:top-24 lg:space-y-1">
      {engagements.map((e) => {
        const on = e.id === active
        return (
          <button key={e.id} id={`onglet-${e.id}`} type="button" role="tab" aria-selected={on} aria-controls="mandat" tabIndex={on ? 0 : -1} onClick={() => onSelect(e.id)}
            className={`relative flex w-full flex-col rounded-lg px-4 py-3 text-left transition-[background-color,box-shadow] duration-200 ${on ? 'bg-surface shadow-[inset_0_0_0_1px_var(--accent)]' : 'shadow-[inset_0_0_0_1px_var(--line)] hover:bg-raised lg:shadow-none'}`}>
            <span className="leading-snug font-semibold">{e.organisation}</span>
            <span className="mt-1 text-sm leading-snug text-muted">{e.role}</span>
            <span className="mt-auto flex flex-wrap items-center gap-x-4 pt-2 text-sm text-muted tabular-nums lg:pt-1.5">
              <Status value={e.statut} />
              {e.events.length > 0 && <span>{e.events.length} événement{e.events.length > 1 ? 's' : ''}</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function EventRow({ event, open }: { event: EventItem; open: boolean }) {
  const { icon: Icon } = event
  const facts = [event.dateOuEdition, event.echelle].filter(Boolean)
  return (
    <details className="event group border-t border-line" open={open}>
      <summary className="flex min-h-14 items-start gap-4 rounded-lg py-4">
        <Icon size={20} aria-hidden className="mt-0.5 shrink-0 text-accent" />
        <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
          <h5 className="leading-snug font-semibold">{event.titre}</h5>
          {facts.length > 0 && <span className="mt-1 block text-sm text-muted tabular-nums sm:mt-0 sm:shrink-0 sm:text-right">{facts.join(', ')}</span>}
        </span>
        <ChevronDown size={20} aria-hidden className="mt-0.5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <dl className="grid gap-x-8 gap-y-4 pb-6 sm:grid-cols-[7rem_1fr] sm:pl-9">
        <dt className="text-sm text-muted sm:pt-0.5">Mon rôle</dt><dd className="-mt-3 sm:mt-0">{event.monRole}</dd>
        <dt className="text-sm text-muted sm:pt-0.5">Contexte</dt><dd className="-mt-3 sm:mt-0">{event.contexte}</dd>
        <dt className="text-sm text-muted sm:pt-0.5">Actions clés</dt>
        <dd className="-mt-3 sm:mt-0"><ul className="list-disc space-y-1 pl-5 marker:text-accent">{event.actionsCles.map((a) => <li key={a}>{a}</li>)}</ul></dd>
      </dl>
    </details>
  )
}

function Panel({ e, onPhotos }: { e: Engagement; onPhotos: (slides: Slide[]) => void }) {
  const photos = photosFor(e.imageKey)
  const heading = 'text-lg leading-snug font-semibold'
  return (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="display text-[clamp(1.5rem,3vw,2rem)]">{e.organisation}</h3>
          <p className="mt-2 text-lg leading-snug">{e.role}</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted tabular-nums"><Status value={e.statut} />{e.mandat && <span>{e.mandat}</span>}</p>
        </div>
        {photos.length > 0 && (
          <button type="button" aria-label={`Voir les photos\u00a0: ${e.organisation}`} onClick={() => onPhotos(photos.map((p) => ({ ...p, caption: captionFor(p, e.imageKey, e.organisation) })))}
            className={`aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg border border-line sm:w-56 ${photos[0].placeholder ? 'max-sm:hidden' : ''}`}>
            <Cover photos={photos} alt={e.organisation} imageKey={e.imageKey} motif={e.motif} icon={e.icon} />
          </button>
        )}
      </div>

      <section className="mt-8">
        <h4 className={heading}>Mon rôle durant le mandat</h4>
        <p className="mt-2 max-w-2xl text-[17px]">{e.missionResume}</p>
        <div className="mt-4"><Tags items={e.perimetre} /></div>
        {e.axes && (
          <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {e.axes.map((a) => <div key={a.titre} className="border-t border-line pt-4"><dt className="font-semibold">{a.titre}</dt><dd className="mt-1 text-muted">{a.texte}</dd></div>)}
          </dl>
        )}
      </section>

      {(e.events.length > 0 || e.aVenir) && (
        <section className="mt-10">
          <h4 className={`${heading} mb-4`}>Événements du mandat</h4>
          {e.events.length > 0
            ? <div className="border-b border-line">{e.events.map((event, i) => <EventRow key={event.titre} event={event} open={i === 0} />)}</div>
            : <p className="rounded-lg border border-dashed border-line-strong px-5 py-6 text-muted">Les événements de ce mandat seront présentés ici.</p>}
          {e.autres && <p className="mt-5 text-muted"><span className="font-medium text-ink">Également organisés{'\u00a0'}:</span> {e.autres.join(', ')}.</p>}
        </section>
      )}
    </>
  )
}

function Mandates({ onPhotos }: { onPhotos: (slides: Slide[]) => void }) {
  const [params, setParams] = useSearchParams()
  const asked = engagements.find((e) => e.id === params.get('mandat'))
  const current = asked ?? engagements[0]
  const section = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const shared = useRef(Boolean(asked))

  // Un lien partagé ouvre directement sur le mandat, sauf si une position de lecture est déjà rétablie.
  useEffect(() => {
    if (!shared.current) return
    const frame = requestAnimationFrame(() => { if (window.scrollY < 10) section.current?.scrollIntoView({ behavior: 'instant' }) })
    return () => cancelAnimationFrame(frame)
  }, [])

  // Le nouveau panneau peut être plus court : si son début est hors écran, on y revient.
  const shown = useRef(current.id)
  useEffect(() => {
    if (shown.current === current.id) return
    shown.current = current.id
    if (panel.current && panel.current.getBoundingClientRect().top < 0) panel.current.scrollIntoView({ behavior: 'instant' })
  }, [current.id])

  return (
    <section ref={section} className="scroll-mt-24">
      <SectionTitle title="Responsabilités & événements" />
      <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-4"><Picker active={current.id} onSelect={(id) => setParams({ mandat: id }, { replace: true })} /></div>
        <div ref={panel} id="mandat" role="tabpanel" aria-labelledby={`onglet-${current.id}`} className="min-w-0 scroll-mt-24 lg:col-span-8 lg:min-h-[40rem]">
          <motion.div key={current.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease }}>
            <Panel e={current} onPhotos={onPhotos} />
          </motion.div>
        </div>
      </div>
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
            <Reveal delay={(i % 2) * 0.08} className="border-t border-ink pt-5">
              <h3 className="flex items-center gap-3 text-lg leading-snug font-bold"><Icon size={20} aria-hidden className="shrink-0 text-accent" />{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Leadership() {
  const [slides, setSlides] = useState<Slide[]>([])
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <PageHeader title="Vie associative & leadership">Du BDE au Rotary, j’ai appris à réunir des gens autour d’un projet, à tenir un calendrier et à passer le relais.</PageHeader>
      <KeyFigures />
      <div className="wrap-page pt-16 sm:pt-20">
        <Mandates onPhotos={(photos) => { setSlides(photos); setOpen(0) }} />
        <LeadSkills />
      </div>
      <Lightbox slides={slides} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  )
}
