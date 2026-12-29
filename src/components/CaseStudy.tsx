import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Project } from '../data/portfolioData'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { Reveal } from './Motion'

const sections = [
  { id: 'contexte', nav: 'Contexte', title: 'Contexte et problématique' },
  { id: 'role', nav: 'Mon rôle', title: 'Mon rôle et mes réalisations' },
  { id: 'architecture', nav: 'Architecture', title: 'Architecture et flux de données' },
  { id: 'defis', nav: 'Défis', title: 'Défis techniques et solutions' },
  { id: 'resultats', nav: 'Résultats', title: 'Impact et résultats' },
]

/** Sommaire collant. Des boutons plutôt que des ancres : le # de l'URL sert déjà au routeur. */
function Summary() {
  const [active, setActive] = useState(sections[0].id)
  const list = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const update = () => {
      const passed = sections.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < 220)
      setActive((passed.at(-1) ?? sections[0]).id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  // Sur téléphone, l'onglet actif reste visible dans la barre.
  useEffect(() => {
    const ul = list.current
    const tab = ul?.querySelector<HTMLElement>('[aria-current]')
    if (ul && tab) ul.scrollTo({ left: tab.offsetLeft - (ul.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])
  function go(id: string) {
    const target = document.getElementById(id)
    target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    target?.focus({ preventScroll: true })
  }
  return (
    <nav aria-label="Sommaire de l’étude de cas" className="sticky top-20 z-30 -mx-3 mt-12 border-b border-line bg-bg/90 px-3 backdrop-blur-lg">
      <ul ref={list} className="relative flex gap-1 overflow-x-auto [scrollbar-width:none]">
        {sections.map((s) => {
          const on = s.id === active
          return (
            <li key={s.id} className="shrink-0">
              <button type="button" onClick={() => go(s.id)} aria-current={on ? 'true' : undefined} className={`relative min-h-12 px-3.5 text-[15px] font-medium transition-colors ${on ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                {s.nav}
                {on && <motion.span layoutId="case-nav" className="absolute inset-x-3 bottom-0 h-0.5 bg-accent" transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }} />}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function Section({ index, children }: { index: number; children: ReactNode }) {
  const { id, title } = sections[index]
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-titre`} className="scroll-mt-36 pt-14 sm:scroll-mt-40 sm:pt-16 outline-none">
      <h2 id={`${id}-titre`} className="display mb-7 text-[clamp(1.5rem,3vw,2.1rem)]">{title}</h2>
      {children}
    </section>
  )
}

export function CaseStudy({ project: p }: { project: Project }) {
  return (
    <div>
      <Summary />

      <Section index={0}>
        <Reveal className="max-w-3xl space-y-4 text-lg">{p.problem.map((t) => <p key={t}>{t}</p>)}</Reveal>
      </Section>

      <Section index={1}>
        <div className="divide-y divide-line border-y border-line">
          {p.role.map((group) => (
            <Reveal key={group.area} className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[15rem_1fr]">
              <h3 className="text-lg font-bold">{group.area}</h3>
              <ul className="space-y-2.5">
                {group.items.map((item) => <li key={item} className="flex gap-3"><Check size={18} aria-hidden className="mt-1 shrink-0 text-accent-2" /><span>{item}</span></li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section index={2}>
        <ArchitectureDiagram steps={p.architecture} />
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="mb-5 text-lg font-bold">Le trajet d’une donnée</h3>
            <ol className="relative space-y-6 before:absolute before:inset-y-3 before:left-[0.95rem] before:w-px before:bg-line">
              {p.flow.map((step, i) => (
                <li key={step}>
                  <Reveal delay={i * 0.07} className="relative flex gap-4">
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-solid font-mono text-sm text-accent shadow-[inset_0_0_0_1.5px_var(--accent)]">{i + 1}</span>
                    <span className="pt-0.5">{step}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <dl className="space-y-6">
            {p.technical.map((t, i) => (
              <Reveal key={t.label} delay={i * 0.07}>
                <dt className="text-lg font-bold">{t.label}</dt>
                <dd className="mt-1 text-muted">{t.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        {p.schemas?.map((s) => (
          <Reveal key={s.file} className="mt-14">
            <figure>
              <a href={`${import.meta.env.BASE_URL}images/${s.file}`} target="_blank" rel="noreferrer" aria-label="Ouvrir le schéma en grand" className="card lift block overflow-hidden bg-[#0a1228]! p-3 sm:p-5">
                <img src={`${import.meta.env.BASE_URL}images/${s.file}`} alt={s.caption} loading="lazy" className="mx-auto max-h-[56rem] w-full object-contain" />
              </a>
              <figcaption className="mt-3 text-sm text-muted">{s.caption} Cliquez pour l’agrandir.</figcaption>
            </figure>
          </Reveal>
        ))}
      </Section>

      <Section index={3}>
        <ul className={`grid gap-5 ${p.challenges.length > 2 ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
          {p.challenges.map((c, i) => (
            <li key={c.problem}>
              <Reveal delay={i * 0.08} className="card flex h-full flex-col p-5 sm:p-6">
                <h3 className="text-lg leading-snug font-bold">{c.problem}</h3>
                <p className="mt-4 border-t border-line pt-4 text-muted"><span className="font-semibold text-accent-2">Solution : </span>{c.solution}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section index={4}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {p.results.metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08} className="flex flex-col-reverse justify-end border-t-2 border-accent pt-4">
              <dt className="mt-1.5 text-[15px] leading-snug text-muted">{m.label}</dt>
              <dd className="display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight">{m.value}</dd>
            </Reveal>
          ))}
        </dl>
        <Reveal className="mt-9 max-w-3xl space-y-4 text-lg">{p.results.text.map((t) => <p key={t}>{t}</p>)}</Reveal>
      </Section>
    </div>
  )
}
