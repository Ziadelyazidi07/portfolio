import type { Certification } from '../data/portfolioData'

/** Badge dessiné pour le site (public/images/certs/), décoratif : le titre est toujours écrit à côté. */
export function CertBadge({ cert, className = '' }: { cert: Certification; className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}images/certs/${cert.badge}`} width={240} height={240} alt="" loading="lazy" className={className} />
}
