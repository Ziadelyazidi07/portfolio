import { motion } from 'framer-motion'
import { ArrowRight, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { Counter, ease, Reveal, Typewriter } from '../components/Motion'
import { CertBadge } from '../components/CertBadge'
import { Portrait } from '../components/Portrait'
import { ProjectCard } from '../components/ProjectCard'
import { SecurityNotice } from '../components/SecurityNotice'
import { ButtonLink, CvButton, SectionTitle } from '../components/Ui'
import { Cover } from '../components/Visual'
import { availability, certifications, cvVersions, education, engagements, profile, projects, stats } from '../data/portfolioData'
import { photosFor } from '../lib/media'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
})

/** Un badge par organisme pour l'aperçu. */
const certPreview = certifications.filter((c, i) => certifications.findIndex((x) => x.issuer === c.issuer) === i)

export default function Home() {
  const featured = projects.filter((p) => p.featured)
  const community = engagements.filter((e) => e.featured)

  return (
    <>
      <section className="wrap-page grid grid-cols-1 items-center gap-12 pt-12 pb-16 md:grid-cols-12 md:gap-10 lg:pt-16 lg:pb-20">
        <div className="md:col-span-7">
          <h1>
            <motion.span {...rise(0)} className="display block text-[clamp(2.5rem,11.5vw,3.5rem)] leading-none md:text-[clamp(3rem,6.4vw,5rem)]">{profile.firstName} {profile.lastName}</motion.span>
            <motion.span {...rise(0.05)} className="mt-4 block text-lg font-medium text-muted sm:text-xl">{profile.title}</motion.span>
          </h1>
          <motion.p {...rise(0.08)} className="mt-6 min-h-[2.7em] text-[clamp(1.3rem,2.7vw,1.85rem)] leading-snug font-semibold sm:min-h-[1.4em]">
            {profile.typewriterPrefix} <Typewriter phrases={profile.typewriter} />
          </motion.p>
          <motion.p {...rise(0.16)} className="mt-4 max-w-xl text-[17px] text-muted sm:text-lg">{profile.summary}</motion.p>
          <motion.div {...rise(0.24)} className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <ButtonLink to="/projects" className="max-sm:col-span-2 max-sm:min-h-12">Voir mes projets <ArrowRight size={20} aria-hidden /></ButtonLink>
            <CvButton className="max-sm:min-h-12 max-sm:px-2" />
            <ButtonLink to="/contact" variant="secondary" className="max-sm:min-h-12 max-sm:px-2">Me contacter</ButtonLink>
          </motion.div>
          <motion.p {...rise(0.32)} className="mt-6 font-medium">{availability.short}</motion.p>
        </div>
        <div className="md:col-span-5 lg:col-span-4 lg:col-start-9"><Portrait className="mx-auto w-full max-w-[20rem] md:max-w-none" /></div>
      </section>

      <section aria-label="Mon parcours en chiffres" className="border-y border-line bg-surface">
        <ul className="wrap-page grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <li key={s.label} className={`border-line ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
              <Link to={s.to} className="group block h-full px-4 py-7 sm:px-7">
                <span className="display block text-4xl tabular-nums sm:text-5xl"><Counter value={s.value} /></span>
                <span className="mt-1.5 block text-[15px] leading-snug text-muted transition-colors group-hover:text-accent">{s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap-page pt-16 sm:pt-20">
        <SectionTitle title="Projets à découvrir" to="/projects" linkLabel="Tous les projets" />
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i ? (i % 2) * 0.08 : 0} className={i === 0 ? 'md:col-span-2' : i === featured.length - 1 && featured.length % 2 === 0 ? 'md:col-span-2' : ''}>
              <ProjectCard project={p} wide={i === 0 || (i === featured.length - 1 && featured.length % 2 === 0)} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap-page pt-18 sm:pt-24">
        <SectionTitle title="Ma formation" to="/about" linkLabel="Mon parcours complet" />
        <ol className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr] md:gap-0">
          {education.map((s, i) => (
            <li key={s.title} className="relative border-l border-line pl-6 md:border-t md:border-l-0 md:pt-7 md:pr-8 md:pl-0">
              <span aria-hidden="true" className={`absolute top-1.5 -left-[5.5px] h-2.5 w-2.5 rotate-45 md:-top-[5.5px] md:left-0 ${i === 0 ? 'bg-accent' : 'bg-bg shadow-[inset_0_0_0_1.5px_var(--accent)]'}`} />
              <Reveal delay={i * 0.1}>
                <p className="font-mono text-[13px] text-accent">{s.period}</p>
                <h3 className="mt-1 text-lg leading-snug font-bold">{s.title}</h3>
                <p className="mt-1 text-muted">{s.place}</p>
                {s.badges && <p className="mt-2 text-[15px] font-medium">{s.badges.slice(1).join('. ')}</p>}
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap-page pt-18 sm:pt-24">
        <SectionTitle title="Mes certifications" to="/certifications" linkLabel="Tout voir" />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {certPreview.map((c, i) => (
            <li key={c.issuer}>
              <Reveal delay={i * 0.06} className="flex flex-col items-center text-center">
                <CertBadge cert={c} className="h-28 w-28" />
                <p className="mt-3 leading-snug font-semibold">{c.issuer}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap-page pt-18 sm:pt-24">
        <SectionTitle title="Mon CV" to="/cv" linkLabel="Ouvrir la visionneuse" />
        <div className="grid gap-6 sm:grid-cols-2">
          {cvVersions.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.08}>
              <Card lift className="flex h-full items-center gap-4 p-5 sm:gap-5 sm:p-6">
                <FileText size={24} aria-hidden className="shrink-0 text-accent" />
                <div className="flex-1">
                  <h3 className="text-xl font-bold"><Link to={`/cv?version=${v.id}`} className="cover-link">{v.label}</Link></h3>
                  <p className="mt-1 text-muted">{v.description}</p>
                </div>
                <ArrowRight size={20} aria-hidden className="shrink-0 text-accent" />
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap-page pt-18 sm:pt-24">
        <SectionTitle title="Engagé hors du code" to="/leadership" linkLabel="Mes engagements" />
        <p className="-mt-3 mb-8 max-w-3xl text-muted">Plus de 2 000 participants gérés, plus de 50 bénévoles coordonnés, trois remises de diplômes de l’EHEIM et trois éditions du NASA Space Apps Challenge Oujda.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {community.map((e, i) => (
            <Reveal key={e.organisation} delay={i * 0.08}>
              <Card lift className="flex h-full flex-col overflow-hidden">
                <div className="aspect-[16/10]"><Cover photos={photosFor(e.imageKey)} alt={e.organisation} imageKey={e.imageKey} motif={e.motif} icon={e.icon} /></div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold"><Link to={`/leadership?mandat=${e.id}`} className="cover-link">{e.organisation}</Link></h3>
                  <p className="mt-1.5 text-muted">{e.role}</p>
                  {e.mandat && <p className="mt-1 text-sm text-muted">{e.mandat}</p>}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap-page pt-18 sm:pt-24">
        <SectionTitle title="Sécurité & gouvernance" to="/security" linkLabel="Lire la politique complète" />
        <SecurityNotice compact />
      </section>
    </>
  )
}
