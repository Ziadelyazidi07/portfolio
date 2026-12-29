import { AnimatePresence, motion, useIsPresent } from 'framer-motion'
import { ChevronDown, FileText, Menu, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { availability, profile } from '../data/portfolioData'
import { useReadingProgress } from '../hooks/useReadingProgress'
import { useTheme } from '../hooks/useTheme'
import { contactNav, cvNav, mainNav, moreNav, type NavItem } from '../lib/nav'
import { ease } from './Motion'
import { ThemeToggle } from './ThemeToggle'

const linkBase = 'relative flex h-11 items-center rounded-lg px-3.5 text-[15px] font-medium transition-colors'
const tone = (active: boolean) => (active ? 'text-ink' : 'text-muted hover:text-ink')

/** Trait lumineux partagé : il glisse d'un lien à l'autre. */
function ActiveLine() {
  return (
    <motion.span layoutId="nav-active" aria-hidden="true" transition={{ type: 'spring', bounce: 0.18, duration: 0.55 }}
      className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-linear-to-r from-accent-2 to-accent shadow-[0_0_12px_var(--accent)]" />
  )
}

function BarLink({ to, label }: NavItem) {
  return (
    <li>
      <NavLink to={to} end={to === '/'} className={({ isActive }) => `${linkBase} ${tone(isActive)}`}>
        {({ isActive }) => <>{label}{isActive && <ActiveLine />}</>}
      </NavLink>
    </li>
  )
}

function MoreMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLLIElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const current = moreNav.items.some((i) => i.to === pathname)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const outside = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <li ref={root} className="relative">
      <button ref={trigger} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu-explorer" className={`${linkBase} gap-1.5 ${tone(current || open)}`}>
        {moreNav.label}
        <ChevronDown size={16} aria-hidden className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        {current && <ActiveLine />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul id="menu-explorer" initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} transition={{ duration: 0.2, ease }}
            className="absolute top-[calc(100%+0.9rem)] right-0 w-80 origin-top-right rounded-2xl bg-solid p-2 shadow-[inset_0_0_0_1px_var(--line),var(--shadow)]">
            {moreNav.items.map(({ to, label, hint, icon: Icon }) => (
              <li key={to}>
                <NavLink to={to} onClick={() => setOpen(false)} className={({ isActive }) => `group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-raised ${isActive ? 'bg-raised' : ''}`}>
                  <Icon size={21} strokeWidth={1.7} aria-hidden className="shrink-0 text-accent transition-transform duration-300 group-hover:scale-110" />
                  <span><span className="block font-semibold">{label}</span><span className="block text-sm text-muted">{hint}</span></span>
                </NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  )
}

function Drawer({ onClose, onNavigate }: { onClose: () => void; onNavigate: () => void }) {
  const present = useIsPresent()
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    // Dès le début de la fermeture, la page redevient utilisable.
    if (!present) return
    // Le reste de la page devient inerte : le focus ne peut pas sortir du panneau.
    const rest = [...document.querySelectorAll<HTMLElement>('main, footer, [data-navbar]')]
    rest.forEach((el) => { el.inert = true })
    document.documentElement.style.overflow = 'hidden'
    close.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => { if (wide.matches) onClose() }
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      rest.forEach((el) => { el.inert = false })
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [onClose, present])

  let order = 0
  const item = (n: NavItem) => (
    <motion.li key={n.to} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: 0.08 + order++ * 0.04, ease }}>
      <NavLink to={n.to} end={n.to === '/'} onClick={onNavigate} className={({ isActive }) => `flex min-h-13 items-center gap-3 text-xl font-semibold ${isActive ? 'text-accent' : 'text-ink'}`}>
        {({ isActive }) => <>{isActive && <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-accent" />}{n.label}</>}
      </NavLink>
    </motion.li>
  )
  return (
    <>
      <motion.div aria-hidden="true" onClick={onClose} className="fixed inset-0 z-40 bg-[#030711]/65 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
      <motion.div id="menu-mobile" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-y-0 right-0 z-50 flex w-[min(21rem,88vw)] flex-col overflow-y-auto rounded-l-3xl bg-solid px-6 pt-4 pb-7 shadow-[var(--shadow)] lg:hidden"
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 380, damping: 38 }}
        drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={{ left: 0, right: 0.6 }} dragDirectionLock onDragEnd={(_, i) => { if (i.offset.x > 90 || i.velocity.x > 600) onClose() }}>
        <button ref={close} type="button" onClick={onClose} aria-label="Fermer le menu" className="-mr-2 grid h-12 w-12 shrink-0 place-items-center self-end rounded-xl text-muted hover:bg-raised hover:text-ink"><X size={24} /></button>
        <nav aria-label="Menu mobile" className="mt-2 flex-1">
          <ul>{mainNav.map(item)}</ul>
          <p className="mt-6 mb-1 border-t border-line pt-5 text-sm text-muted">{moreNav.label}</p>
          <ul>{moreNav.items.map(item)}</ul>
          <ul className="mt-5 border-t border-line pt-4">{item(contactNav)}</ul>
        </nav>
        <NavLink to={cvNav.to} onClick={onNavigate} className="mt-7 flex min-h-13 items-center justify-center gap-2 rounded-xl bg-button font-semibold text-white hover:bg-button-hover"><FileText size={19} aria-hidden /> Voir mon CV</NavLink>
        <p className="mt-4 text-center text-sm text-muted">{availability.short}</p>
      </motion.div>
    </>
  )
}

export function Navbar() {
  const { dark, toggle } = useTheme()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const progress = useReadingProgress()
  const closeDrawer = useCallback(() => {
    setOpen(false)
    setTimeout(() => menuButton.current?.focus({ preventScroll: true }), 50)
  }, [])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div data-navbar className={`navbar mx-auto max-w-[76rem] ${scrolled ? 'is-scrolled' : ''}`}>
        <nav aria-label="Navigation principale" className="flex h-15 items-center justify-between gap-3 pr-2 pl-4 sm:pl-6">
          <NavLink to="/" className="display flex min-h-11 items-center gap-[0.3em] text-lg whitespace-nowrap">{profile.firstName} <span className="text-accent">{profile.lastName}</span></NavLink>
          <ul className="hidden items-center lg:flex">
            {mainNav.map((n) => <BarLink key={n.to} {...n} />)}
            <MoreMenu pathname={pathname} />
            <BarLink {...contactNav} />
          </ul>
          <div className="flex items-center gap-1">
            <ThemeToggle dark={dark} toggle={toggle} />
            <NavLink to={cvNav.to} className={({ isActive }) => `cv-cta hidden h-11 items-center gap-2 rounded-xl px-5 font-semibold text-white sm:flex ${isActive ? 'is-active' : ''}`}><FileText size={17} aria-hidden /> Mon CV</NavLink>
            <button ref={menuButton} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="menu-mobile" aria-label="Ouvrir le menu" className="grid h-11 w-11 place-items-center rounded-xl text-ink hover:bg-raised lg:hidden"><Menu size={23} /></button>
          </div>
        </nav>
        <motion.div aria-hidden="true" data-progress className="absolute inset-x-5 bottom-0 h-0.5 origin-left rounded-full bg-linear-to-r from-accent-2 via-accent to-violet" style={{ scaleX: progress }} />
      </div>
      <AnimatePresence>{open && <Drawer key="drawer" onClose={closeDrawer} onNavigate={() => setOpen(false)} />}</AnimatePresence>
    </header>
  )
}
