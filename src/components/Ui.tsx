import { motion } from 'framer-motion'
import { ArrowRight, FileText } from 'lucide-react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const base = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[15px] font-semibold transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.98]'
export const buttonStyles = {
  primary: `${base} bg-button text-white hover:bg-button-hover`,
  secondary: `${base} bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1.5px_var(--accent)]`,
}

export function ButtonLink({ variant = 'primary', className = '', ...props }: ComponentPropsWithoutRef<typeof Link> & { variant?: keyof typeof buttonStyles }) {
  return <Link {...props} className={`${buttonStyles[variant]} ${className}`} />
}

export function CvButton({ className }: { className?: string }) {
  return <ButtonLink to="/cv" variant="secondary" className={className}><FileText size={18} aria-hidden /> Voir mon CV</ButtonLink>
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="wrap-page pt-10 pb-8 sm:pt-20 sm:pb-12">
      <h1 className="display text-[clamp(2.1rem,5.5vw,3.75rem)]">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-[17px] text-muted sm:mt-5 sm:text-lg">{children}</p>}
    </header>
  )
}

export function SectionTitle({ title, to, linkLabel }: { title: string; to?: string; linkLabel?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <h2 className="display text-[clamp(1.6rem,3.4vw,2.3rem)]">{title}</h2>
      {to && <TextLink to={to}>{linkLabel}</TextLink>}
    </div>
  )
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline">
      {children}
      <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

export function Filters<T extends string>({ options, active, onChange, counts, label }: {
  options: { id: T; label: string }[]; active: T | 'tous'; onChange: (id: T | 'tous') => void; counts: Record<string, number>; label: string
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {[{ id: 'tous' as const, label: 'Tous' }, ...options].map((o) => {
        const on = active === o.id
        return (
          <button key={o.id} type="button" aria-pressed={on} onClick={() => onChange(o.id)}
            className={`relative min-h-11 rounded-lg px-3.5 text-[15px] sm:px-4 font-medium transition-colors ${on ? 'text-white' : 'text-muted shadow-[inset_0_0_0_1px_var(--line)] hover:text-ink'}`}>
            {on && <motion.span layoutId={`filter-${label}`} className="absolute inset-0 rounded-lg bg-button" transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }} />}
            <span className="relative">{o.label} <span className="font-mono text-[13px]">{counts[o.id] ?? 0}</span></span>
          </button>
        )
      })}
    </div>
  )
}

export function Stack({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items
  const rest = items.length - shown.length
  return (
    <ul className="flex flex-wrap gap-1.5 font-mono text-[13px] text-muted">
      {shown.map((s) => <li key={s} className="rounded-md bg-raised px-2 py-1 leading-tight">{s}</li>)}
      {rest > 0 && <li className="px-1 py-1 leading-tight"><span aria-hidden="true">+{rest}</span><span className="sr-only">et {rest} autres</span></li>}
    </ul>
  )
}
