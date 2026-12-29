import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

/** Affiche le thème vers lequel on va. */
export function ThemeToggle({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const Icon = dark ? Sun : Moon
  return (
    <button type="button" onClick={toggle} aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-ink">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={String(dark)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}><Icon size={20} aria-hidden /></motion.span>
      </AnimatePresence>
    </button>
  )
}
