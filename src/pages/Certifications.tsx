import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Card } from '../components/Card'
import { CertBadge } from '../components/CertBadge'
import { ease } from '../components/Motion'
import { buttonStyles, Filters, PageHeader } from '../components/Ui'
import { certCategories, certifications, profile } from '../data/portfolioData'
import { useFilter } from '../hooks/useFilter'

const ids = certCategories.map((c) => c.id)
const counts: Record<string, number> = { tous: certifications.length }
for (const id of ids) counts[id] = certifications.filter((c) => c.category === id).length

export default function Certifications() {
  const [active, setActive] = useFilter(ids)
  const shown = active === 'tous' ? certifications : certifications.filter((c) => c.category === active)
  return (
    <>
      <PageHeader title="Certifications & parcours">Gestion de projet, ERP, réseaux : ce que j’apprends en dehors des cours.</PageHeader>
      <div className="wrap-page">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <Filters label="Filtrer les certifications" options={certCategories} active={active} onChange={setActive} counts={counts} />
          <a href={profile.credly} target="_blank" rel="noreferrer" className={`${buttonStyles.secondary} max-sm:w-full`}>Mes badges sur Credly <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <h2 className="sr-only">Liste des certifications</h2>
        <motion.ul layout className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((c) => (
              <motion.li key={c.issuer + c.title} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, ease }}>
                <Card lift={!!c.url} className="flex h-full flex-col overflow-hidden">
                  <div className="grid place-items-center bg-raised py-6"><CertBadge cert={c} className="h-32 w-32 sm:h-36 sm:w-36" /></div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg leading-snug font-bold">
                      {c.url ? <a href={c.url} target="_blank" rel="noreferrer" className="cover-link">{c.title}</a> : c.title}
                    </h3>
                    <p className="mt-1 text-muted">{c.issuer}</p>
                    <p className="mt-2 text-[15px] text-muted">{c.description}</p>
                    <p className="mt-3 text-sm text-muted">{[c.kind, c.date].filter(Boolean).join(', ')}</p>
                  </div>
                </Card>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        <p className="mt-8 text-sm text-muted">Badges dessinés pour ce site. Ce ne sont ni les logos ni les marques déposées des organismes.</p>
      </div>
    </>
  )
}
