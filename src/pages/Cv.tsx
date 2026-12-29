import { AnimatePresence, motion } from 'framer-motion'
import { Download, FileText, Mail, SquareArrowOutUpRight } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ease } from '../components/Motion'
import { ButtonLink, buttonStyles, PageHeader } from '../components/Ui'
import { profile } from '../data/portfolioData'
import { useMedia } from '../hooks/useMedia'
import { cvs } from '../lib/media'

type Version = (typeof cvs)[number]

const canEmbed = navigator.pdfViewerEnabled !== false
/** Téléphones et tablettes : un PDF intégré y est absent ou limité à sa première page. */
const COMPACT = '(width < 40rem), (pointer: coarse)'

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

function CvActions({ cv, large }: { cv: Version; large?: boolean }) {
  const size = large ? 'min-h-13 w-full text-base' : ''
  return (
    <>
      <a href={cv.url ?? undefined} target="_blank" rel="noreferrer" className={`${large ? buttonStyles.primary : buttonStyles.secondary} ${size}`}><SquareArrowOutUpRight size={18} aria-hidden /> Ouvrir le PDF</a>
      <a href={cv.url ?? undefined} download={cv.downloadAs} className={`${large ? buttonStyles.secondary : buttonStyles.primary} ${size}`}><Download size={18} aria-hidden /> Télécharger</a>
    </>
  )
}

/** Vue tactile : la feuille ouvre le lecteur PDF du téléphone, où l'on peut zoomer. */
function CompactViewer({ cv }: { cv: Version }) {
  return (
    <div className="card flex min-h-[min(30rem,58dvh)] flex-col items-center justify-center gap-5 p-5 sm:p-8">
      <a href={cv.url ?? undefined} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="w-30 rounded-md bg-white p-3 shadow-[0_0_0_1px_rgb(15_23_42/0.1),var(--shadow)] transition-transform active:scale-[0.98]">
        <span className="flex items-center gap-2.5"><span className="h-6 w-6 rounded-full bg-[#c9d8f7]" /><span className="flex-1 space-y-1.5"><span className="block h-2 rounded-full bg-[#1f56dc]" /><span className="block h-1.5 w-2/3 rounded-full bg-[#c3ccdd]" /></span></span>
        {[[90, 100, 72], [100, 84, 94], [96, 66, 88]].map((lines, i) => (
          <span key={i} className="mt-3 block space-y-1"><span className="block h-1.5 w-1/3 rounded-full bg-[#7fa3ee]" />{lines.map((w) => <span key={w} className="block h-1 rounded-full bg-[#dbe1ec]" style={{ width: `${w}%` }} />)}</span>
        ))}
      </a>
      <div className="text-center"><h2 className="display text-2xl">CV {cv.label}</h2><p className="mt-2 text-muted">{cv.description}</p></div>
      <div className="grid w-full max-w-sm gap-3"><CvActions cv={cv} large /></div>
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
    <div className="card relative h-[88dvh] min-h-112 overflow-hidden">
      {!loaded && <p role="status" className="absolute inset-0 grid place-items-center text-muted">Chargement du CV…</p>}
      <iframe src={`${cv.url}#view=FitH`} title={`CV de ${profile.firstName} ${profile.lastName}, ${cv.label}`} onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  )
}

export default function Cv() {
  const [params, setParams] = useSearchParams()
  const compact = useMedia(COMPACT)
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
      <PageHeader title="Mon CV">Choisissez une version, puis ouvrez-la ou téléchargez-la.</PageHeader>
      <div className="wrap-page">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Version du CV" onKeyDown={onKeyDown} className="flex rounded-xl bg-surface max-sm:w-full p-1 shadow-[inset_0_0_0_1px_var(--line)]">
            {cvs.map((c) => {
              const on = c.id === cv.id
              return (
                <button key={c.id} id={`cv-tab-${c.id}`} type="button" role="tab" aria-selected={on} aria-controls="cv-panel" tabIndex={on ? 0 : -1} onClick={() => select(c.id)}
                  className={`relative min-h-11 rounded-lg px-3 font-semibold whitespace-nowrap max-sm:flex-1 sm:px-5 transition-colors ${on ? 'text-white' : 'text-muted hover:text-ink'}`}>
                  {on && <motion.span layoutId="cv-tab" className="absolute inset-0 rounded-lg bg-button" transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }} />}
                  <span className="relative">{c.label}</span>
                </button>
              )
            })}
          </div>
          {cv.url && !compact && (
            <div className="flex flex-wrap gap-3">
              <CvActions cv={cv} />
            </div>
          )}
        </div>
        <div id="cv-panel" role="tabpanel" aria-labelledby={`cv-tab-${cv.id}`} className="mt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={cv.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease }}>
              {cv.url && compact
                ? <CompactViewer cv={cv} />
                : <><p className="mb-4 text-muted">{cv.description}</p><Viewer cv={cv} /></>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  )
}
