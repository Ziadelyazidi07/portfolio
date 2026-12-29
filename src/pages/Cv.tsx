import { AnimatePresence, motion } from 'framer-motion'
import { Download, FileText, Mail, Maximize2 } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ease } from '../components/Motion'
import { ButtonLink, buttonStyles, PageHeader } from '../components/Ui'
import { profile } from '../data/portfolioData'
import { cvs } from '../lib/media'

type Version = (typeof cvs)[number]

/** Certains navigateurs mobiles n'affichent pas les PDF dans une page : on propose alors de l'ouvrir. */
const canEmbed = navigator.pdfViewerEnabled !== false

function Message({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card grid min-h-96 place-items-center p-8 text-center">
      <div className="flex max-w-lg flex-col items-center gap-4">
        <FileText size={44} strokeWidth={1.3} aria-hidden className="text-accent" />
        <h2 className="display text-2xl">{title}</h2>
        {children}
      </div>
    </div>
  )
}

function Viewer({ cv }: { cv: Version }) {
  const [loaded, setLoaded] = useState(false)
  if (!cv.url)
    return (
      <Message title="Ce CV sera bientôt disponible">
        <p className="text-muted">Je vous l’envoie volontiers par e-mail en attendant.</p>
        <ButtonLink to="/contact?objet=cv"><Mail size={18} aria-hidden /> Demander mon CV</ButtonLink>
        {import.meta.env.DEV && (
          <p className="mt-2 rounded-lg bg-raised px-4 py-3 text-sm">
            Visible uniquement en local : dépose le fichier dans <code className="font-mono text-accent">public/cv/{cv.file}</code>
          </p>
        )}
      </Message>
    )
  if (!canEmbed)
    return (
      <Message title={`CV, ${cv.label}`}>
        <p className="text-muted">Votre navigateur n’affiche pas les PDF dans la page. Utilisez les boutons ci-dessus pour l’ouvrir ou le télécharger.</p>
      </Message>
    )
  return (
    <div className="card relative h-[78dvh] min-h-112 overflow-hidden sm:h-[88dvh]">
      {!loaded && <p role="status" className="absolute inset-0 grid place-items-center text-muted">Chargement du CV…</p>}
      <iframe src={`${cv.url}#view=FitH`} title={`CV de ${profile.firstName} ${profile.lastName}, ${cv.label}`} onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  )
}

export default function Cv() {
  const [params, setParams] = useSearchParams()
  const cv = cvs.find((c) => c.id === params.get('version')) ?? cvs[0]
  const select = (id: string) => setParams({ version: id }, { replace: true })

  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = cvs[(cvs.indexOf(cv) + step + cvs.length) % cvs.length]
    select(next.id)
    document.getElementById(`cv-tab-${next.id}`)?.focus()
  }

  return (
    <>
      <PageHeader title="Mon CV">Choisissez une version, lisez-la ici ou téléchargez-la.</PageHeader>
      <div className="wrap-page">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Version du CV" onKeyDown={onKeyDown} className="flex rounded-xl bg-surface p-1 shadow-[inset_0_0_0_1px_var(--line)]">
            {cvs.map((c) => {
              const on = c.id === cv.id
              return (
                <button key={c.id} id={`cv-tab-${c.id}`} type="button" role="tab" aria-selected={on} aria-controls="cv-panel" tabIndex={on ? 0 : -1} onClick={() => select(c.id)}
                  className={`relative min-h-11 rounded-lg px-3 whitespace-nowrap sm:px-5 font-semibold transition-colors ${on ? 'text-white' : 'text-muted hover:text-ink'}`}>
                  {on && <motion.span layoutId="cv-tab" className="absolute inset-0 rounded-lg bg-button" transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }} />}
                  <span className="relative">{c.label}</span>
                </button>
              )
            })}
          </div>
          {cv.url && (
            <div className="flex flex-wrap gap-3">
              <a href={cv.url} target="_blank" rel="noreferrer" className={buttonStyles.secondary}><Maximize2 size={17} aria-hidden /> Ouvrir en plein écran</a>
              <a href={cv.url} download={cv.downloadAs} className={buttonStyles.primary}><Download size={18} aria-hidden /> Télécharger</a>
            </div>
          )}
        </div>
        <div id="cv-panel" role="tabpanel" aria-labelledby={`cv-tab-${cv.id}`} className="mt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={cv.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease }}>
              <p className="mb-4 text-muted">{cv.description}</p>
              <Viewer cv={cv} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  )
}
