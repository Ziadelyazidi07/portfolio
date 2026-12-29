import { AnimatePresence, motion } from 'framer-motion'
import { ease } from '../components/Motion'
import { ProjectCard } from '../components/ProjectCard'
import { Filters, PageHeader } from '../components/Ui'
import { projectCategories, projects } from '../data/portfolioData'
import { useFilter } from '../hooks/useFilter'

const ids = projectCategories.map((c) => c.id)
const counts: Record<string, number> = { tous: projects.length }
for (const id of ids) counts[id] = projects.filter((p) => p.categories.includes(id)).length

export default function Projects() {
  const [active, setActive] = useFilter(ids)
  const shown = active === 'tous' ? projects : projects.filter((p) => p.categories.includes(active))
  return (
    <>
      <PageHeader title="Expériences & projets">Un stage en entreprise, un hackathon, des projets d’équipe et des projets personnels. Chaque fiche détaille le besoin, l’architecture et la stack.</PageHeader>
      <div className="wrap-page">
        <Filters label="Filtrer les projets" options={projectCategories} active={active} onChange={setActive} counts={counts} />
        <h2 className="sr-only">Liste des projets</h2>
        <motion.ul layout className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <motion.li key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35, ease }}>
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </>
  )
}
