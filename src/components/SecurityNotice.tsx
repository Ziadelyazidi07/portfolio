import { CameraOff, FolderLock, KeyRound, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/portfolioData'
import { DevNote } from './DevNote'

/** Le périmètre est lu dans les fiches projet : il ne peut pas les contredire. */
const label = (p: (typeof projects)[number]) => p.shortTitle ?? p.title
const scopes = [
  { status: 'Public', items: projects.filter((p) => p.repo && !p.repoPrivate).map(label) },
  { status: 'Privé', items: projects.filter((p) => p.repoPrivate).map(label) },
  ...projects.filter((p) => p.repoStatus).map((p) => ({ status: p.repoStatus!, items: [label(p)] })),
]

const rotation = [
  'Révoquer la clé chez le fournisseur et en créer une nouvelle.',
  'Retirer l’ancienne clé du code, des exports et de l’historique Git.',
  'Relire les journaux d’usage pour repérer un accès anormal.',
  'Ranger la nouvelle clé dans une variable d’environnement ou un coffre.',
]

const captures = [
  'Aucun visage identifiable, hormis mon propre portrait.',
  'Aucun nom, e-mail, téléphone ou identifiant de paiement d’un tiers.',
  'Une capture non conforme est recadrée ou écartée.',
  'Les maquettes utilisent des données fictives.',
]

function Block({ icon: Icon, title, heading: H, children }: { icon: LucideIcon; title: string; heading: 'h2' | 'h3'; children: ReactNode }) {
  return (
    <div className="border-t border-ink pt-5 md:col-span-4">
      <H className="flex items-center gap-3 text-lg leading-snug font-semibold"><Icon size={20} aria-hidden className="shrink-0 text-accent" />{title}</H>
      <div className="mt-3 text-muted">{children}</div>
    </div>
  )
}

export function SecurityNotice({ compact }: { compact?: boolean }) {
  const heading = compact ? 'h3' : 'h2'
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-12">
      <Block icon={FolderLock} title="Périmètre des dépôts" heading={heading}>
        <dl className="space-y-3">
          {scopes.map((s) => (
            <div key={s.status}><dt className="text-sm">{s.status}</dt><dd className="font-medium text-ink">{s.items.join(', ')}</dd></div>
          ))}
        </dl>
        {!compact && <p className="mt-4">Un projet sans dépôt public n’a pas de lien sur ce site. Une démonstration reste possible sur demande.</p>}
      </Block>

      <Block icon={KeyRound} title="Secrets et rotation des clés" heading={heading}>
        <p>Une clé, un jeton ou un mot de passe n’a pas sa place dans un dépôt. Toute clé exposée est considérée comme compromise.</p>
        {!compact && <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-ink marker:tabular-nums">{rotation.map((r) => <li key={r} className="pl-1">{r}</li>)}</ol>}
        {!compact && <p className="mt-4">Les exports d’automatisation, n8n compris, doivent être relus avec la même exigence avant toute publication.</p>}
        <DevNote>Rappel opérations : voir NOTES.local.md</DevNote>
      </Block>

      <Block icon={CameraOff} title="Confidentialité des captures" heading={heading}>
        {compact
          ? <p>Les captures sont anonymisées ou écartées : ni visage identifiable, hormis mon portrait, ni donnée personnelle d’un tiers.</p>
          : <><ul className="list-disc space-y-2 pl-5">{captures.map((c) => <li key={c} className="pl-1">{c}</li>)}</ul>
              <p className="mt-2">Une image vous concerne ? <Link to="/contact" className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">Demandez son retrait</Link></p></>}
      </Block>
    </div>
  )
}
