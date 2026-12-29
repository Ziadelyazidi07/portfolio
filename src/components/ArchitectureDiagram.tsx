import { motion } from 'framer-motion'
import { Fragment } from 'react'
import type { Project } from '../data/portfolioData'
import { ease } from './Motion'

/** Chaîne technique du projet : colonnes sur grand écran, pile verticale sur mobile. */
export function ArchitectureDiagram({ steps }: { steps: Project['architecture'] }) {
  return (
    <ol className="flex flex-col lg:flex-row lg:items-stretch">
      {steps.map((step, i) => (
        <Fragment key={step.label}>
          {i > 0 && (
            <li aria-hidden="true" className="grid shrink-0 place-items-center text-muted">
              <svg viewBox="0 0 48 12" className="my-3 h-3 w-12 rotate-90 lg:my-0 lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.500">
                <path className="flow-line" d="M0 6h42" /><path d="m38 2 5 4-5 4" />
              </svg>
            </li>
          )}
          <motion.li
            className="flex flex-1 flex-col rounded-lg bg-surface p-4 shadow-[inset_0_0_0_1px_var(--line)]"
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.12, ease }}
          >
            <span className="mb-3 text-sm text-muted">{step.label}</span>
            <ul className="flex flex-1 flex-col justify-center gap-2">
              {step.nodes.map((n) => <li key={n} className="rounded-md bg-raised px-3 py-2 font-mono text-[13px]">{n}</li>)}
            </ul>
          </motion.li>
        </Fragment>
      ))}
    </ol>
  )
}
