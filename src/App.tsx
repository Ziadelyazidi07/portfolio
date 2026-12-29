import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Footer } from './components/Footer'
import { ease } from './components/Motion'
import { Navbar } from './components/Navbar'
import { profile, projects } from './data/portfolioData'
import { navItems, securityNav } from './lib/nav'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Leadership = lazy(() => import('./pages/Leadership'))
const Certifications = lazy(() => import('./pages/Certifications'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Cv = lazy(() => import('./pages/Cv'))
const Security = lazy(() => import('./pages/Security'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

const name = `${profile.firstName} ${profile.lastName}`

function titleFor(pathname: string) {
  if (pathname === '/') return `${name}, élève-ingénieur Informatique & Gestion`
  const project = projects.find((p) => pathname === `/projects/${p.slug}`)
  const label = project ? (project.shortTitle ?? project.title) : ([...navItems, securityNav].find((n) => n.to === pathname)?.label ?? 'Page introuvable')
  return `${label} | ${name}`
}

/** Position de défilement par entrée d'historique, rétablie avec le bouton retour. */
const scrollPositions = new Map<string, number>()

export default function App() {
  const location = useLocation()
  const navigation = useNavigationType()
  const main = useRef<HTMLElement>(null)
  const firstRender = useRef(true)

  useEffect(() => { window.history.scrollRestoration = 'manual' }, [])

  useEffect(() => {
    const save = () => scrollPositions.set(location.key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [location.key])

  useEffect(() => {
    document.title = titleFor(location.pathname)
    if (firstRender.current) firstRender.current = false
    else main.current?.focus({ preventScroll: true })
  }, [location.pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <button type="button" onClick={() => main.current?.focus()} className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Aller au contenu
      </button>
      <Navbar />
      <main id="main" ref={main} tabIndex={-1} className="flex-1">
        <AnimatePresence mode="wait" initial={false}
          onExitComplete={() => window.scrollTo({ top: navigation === 'POP' ? (scrollPositions.get(location.key) ?? 0) : 0, behavior: 'instant' })}>
          <motion.div key={location.pathname}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease }}>
            <Suspense fallback={<div className="min-h-dvh" aria-busy="true" />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/leadership" element={<Leadership />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/cv" element={<Cv />} />
                <Route path="/security" element={<Security />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
