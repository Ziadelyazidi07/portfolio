import { Link } from 'react-router-dom'
import type { Project } from '../data/portfolioData'
import { photosFor } from '../lib/media'
import { Card } from './Card'
import { Stack } from './Ui'
import { Cover } from './Visual'

export function ProjectCard({ project: p, wide }: { project: Project; wide?: boolean }) {
  return (
    <Card lift className={`flex h-full flex-col overflow-hidden ${wide ? 'lg:grid lg:grid-cols-[1.25fr_1fr]' : ''}`}>
      <div className={`aspect-[16/10] overflow-hidden ${wide ? 'lg:aspect-auto lg:min-h-88' : ''}`}>
        <Cover photos={photosFor(p.imageKey)} alt={`Aperçu de ${p.shortTitle ?? p.title}`} imageKey={p.imageKey} motif={p.motif} icon={p.icon} />
      </div>
      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${wide ? 'lg:justify-center lg:p-9' : ''}`}>
        <h3 className={`font-bold [overflow-wrap:anywhere] ${p.title.length > 40 ? 'text-lg' : wide ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>
          <Link to={`/projects/${p.slug}`} className="cover-link">{p.title}</Link>
        </h3>
        <p className="mt-1.5 text-sm text-accent">{[p.context, p.date].filter(Boolean).join(', ')}</p>
        <p className="mt-3 mb-5 text-muted">{p.summary}</p>
        <div className={wide ? '' : 'mt-auto'}><Stack items={p.stack} max={5} /></div>
      </div>
    </Card>
  )
}
