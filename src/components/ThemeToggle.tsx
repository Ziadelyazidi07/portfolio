import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

/** Interrupteur jour/nuit : le bouton glisse et l'icône pivote. */
export function ThemeToggle({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const Icon = dark ? Moon : Sun
  return (
    <button type="button" onClick={toggle} aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'} className="grid h-11 w-16 shrink-0 place-items-center">
      <span className={`flex h-8 w-14 items-center rounded-full bg-raised p-1 shadow-[inset_0_0_0_1px_var(--line)] ${dark ? 'justify-end' : 'justify-start'}`}>
        <motion.span layout transition={{ type: 'spring', stiffness: 520, damping: 32 }} className={`grid h-6 w-6 place-items-center rounded-full text-white ${dark ? 'bg-button' : 'bg-[#a86400]'}`}>
          <motion.span key={String(dark)} initial={{ rotate: -90, scale: 0.4 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: 0.3 }}><Icon size={14} strokeWidth={2.4} aria-hidden /></motion.span>
        </motion.span>
      </span>
    </button>
  )
}
