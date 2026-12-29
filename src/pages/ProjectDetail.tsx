import { ArrowLeft, ArrowUpRight, Lock } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { GithubIcon } from '../components/BrandIcons'
import { CaseStudy } from '../components/CaseStudy'
import { Lightbox } from '../components/Lightbox'
import { buttonStyles, TextLink } from '../components/Ui'
import { Placeholder } from '../components/Visual'
import { projectCategories, projects } from '../data/portfolioData'
import { captionFor, photosFor } from '../lib/media'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [open, setOpen] = useState<number | null>(null)
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const name = p.shortTitle ?? p.title
  const slides = photosFor(p.imageKey).map((photo) => ({ ...photo, caption: captionFor(photo, p.imageKey, name) }))
  const allPortrait = slides.length > 0 && slides.every((s) => s.portrait)

  return (
    <article className="wrap-page pt-5 sm:pt-8">
      <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 font-medium text-muted hover:text-ink"><ArrowLeft size={18} aria-hidden /> Tous les projets</Link>
      <header className="mt-4 grid gap-8 sm:mt-6 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <div>
          <h1 className={`display [overflow-wrap:anywhere] ${p.title.length > 40 ? 'text-[clamp(1.5rem,3.6vw,2.5rem)]' : 'text-[clamp(2.1rem,5.5vw,3.75rem)]'}`}>{p.title}</h1>
          <p className="mt-4 text-lg text-muted sm:mt-5 sm:text-xl">{p.summary}</p>
          {(p.repo || p.repoStatus) && (
            <div className="mt-7">
              {p.repoPrivate || p.repoStatus
                ? <p className="flex flex-wrap items-center gap-x-2 text-muted"><Lock size={17} aria-hidden className="shrink-0" /> <span>{p.repoStatus ?? 'Dépôt privé'}</span> <Link to="/contact" className="inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline">démonstration sur demande</Link></p>
                : <a href={p.repo} target="_blank" rel="noreferrer" className={buttonStyles.primary}><GithubIcon className="h-4.5 w-4.5" /> Voir le code <ArrowUpRight size={17} aria-hidden /></a>}
            </div>
          )}
        </div>
        <dl className="grid content-start gap-4 border-l border-line pl-6">
          <div><dt className="text-sm text-muted">Contexte</dt><dd className="font-medium">{p.context}</dd></div>
          {p.date && <div><dt className="text-sm text-muted">Période</dt><dd className="font-medium">{p.date}</dd></div>}
          <div><dt className="text-sm text-muted">Domaines</dt><dd className="font-medium">{p.categories.map((c) => projectCategories.find((x) => x.id === c)!.label).join(', ')}</dd></div>
        </dl>
      </header>

      <section aria-label="Images du projet" className="mt-9 sm:mt-12">
        {slides.length ? (
          <>
          <ul className={`${slides.length > 1 ? 'shots' : ''} grid gap-4 ${allPortrait ? 'sm:grid-cols-3 lg:grid-cols-4' : slides.length === 1 ? 'mx-auto max-w-5xl' : 'sm:grid-cols-2'}`}>
            {slides.map((s, i) => (
              <li key={s.src} className={allPortrait ? 'phone' : i === 0 && slides.length > 1 && slides.length % 2 ? 'sm:col-span-2' : ''}>
                <button type="button" onClick={() => setOpen(i)} aria-label={`Agrandir : ${s.caption}`} className="card lift block w-full overflow-hidden">
                  <img src={s.src} width={s.width} height={s.height} alt="" loading={i > 3 ? 'lazy' : 'eager'} className={`w-full ${allPortrait ? 'aspect-[21/43] object-contain' : s.width / s.height > 2 ? 'wide-shot aspect-video' : s.width / s.height > 1.7 ? 'aspect-video object-cover' : `aspect-[16/10] ${s.width / s.height < (s.placeholder ? 1.55 : 1.2) ? 'object-contain' : 'object-cover object-top'}`}`} />
                </button>
              </li>
            ))}
          </ul>
            {slides.length > 1 && <p className="mt-3 text-sm text-muted sm:hidden">Faites glisser pour voir les {slides.length} images.</p>}
            {slides.some((s) => s.placeholder) && <p className="mt-1 text-sm text-muted sm:mt-4">{slides.some((s) => !s.placeholder) ? 'Captures de l’application, puis maquettes illustratives aux données fictives.' : `${slides.length > 1 ? 'Maquettes illustratives' : 'Maquette illustrative'}, données fictives.`}</p>}
          </>
        ) : (
          <div className="card h-56 overflow-hidden sm:h-80"><Placeholder motif={p.motif} icon={p.icon} hint={p.imageKey} /></div>
        )}
      </section>

      <CaseStudy key={p.slug} project={p} />

      <section className="mt-12 sm:mt-14">
        <h2 className="display mb-5 text-2xl">Stack</h2>
        <ul className="flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="rounded-md bg-raised px-3 py-1.5 font-mono text-sm">{s}</li>)}</ul>
      </section>

      <nav aria-label="Projet suivant" className="mt-16 border-t border-line pt-6">
        <p className="text-muted">Projet suivant</p>
        <TextLink to={`/projects/${next.slug}`}><span className="text-xl">{next.shortTitle ?? next.title}</span></TextLink>
      </nav>
      <Lightbox slides={slides} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </article>
  )
}
