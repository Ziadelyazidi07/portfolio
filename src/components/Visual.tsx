import type { LucideIcon } from 'lucide-react'
import type { Motif } from '../data/portfolioData'
import type { Photo } from '../lib/media'

const shapes: Record<Motif, React.ReactNode> = {
  bars: (
    <>
      <path d="M40 250H360M40 200H360M40 150H360M40 100H360" opacity=".35" />
      {[60, 110, 90, 150, 125, 180].map((h, i) => (
        <rect key={i} x={62 + i * 49} y={250 - h} width="28" height={h} fill="currentColor" fillOpacity=".12" />
      ))}
      <path d="m76 176 49-46 49 18 49-58 49 24 49-58" strokeWidth="2" />
    </>
  ),
  nodes: (
    <>
      <path d="M80 90 200 60 320 100 290 220 150 240 80 90 290 220M200 60 150 240M320 100 150 240" opacity=".5" />
      {[[80, 90], [200, 60], [320, 100], [290, 220], [150, 240]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="11" fill="currentColor" fillOpacity=".18" />
      ))}
    </>
  ),
  funnel: (
    <>
      {[300, 236, 172, 108].map((w, i) => (
        <rect key={w} x={200 - w / 2} y={50 + i * 54} width={w} height="34" rx="4" fill="currentColor" fillOpacity={0.05 + i * 0.05} />
      ))}
      <path d="M50 67 146 246M350 67 254 246" strokeDasharray="4 7" opacity=".6" />
    </>
  ),
  scan: (
    <>
      <path d="M70 100V60h40M290 60h40v40M330 200v40h-40M110 240H70v-40" strokeWidth="2.500" />
      <circle cx="200" cy="150" r="78" opacity=".45" />
      <circle cx="200" cy="150" r="118" opacity=".22" />
      <path d="M40 150H360M200 20V280" opacity=".35" strokeDasharray="4 7" />
    </>
  ),
  layers: (
    <>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`m200 ${60 + i * 38} 130 50-130 50-130-50z`} fill="currentColor" fillOpacity=".06" opacity={1 - i * 0.2} />
      ))}
    </>
  ),
  orbit: (
    <>
      {[52, 86, 120, 158].map((r, i) => (
        <circle key={r} cx="200" cy="150" r={r} opacity={0.7 - i * 0.14} strokeDasharray={i % 2 ? '3 7' : undefined} />
      ))}
      <circle cx="286" cy="150" r="7" fill="currentColor" />
      <circle cx="140" cy="46" r="5" fill="currentColor" />
      <circle cx="116" cy="236" r="6" fill="currentColor" />
    </>
  ),
  grid: (
    <>
      {Array.from({ length: 15 }, (_, i) => (
        <rect key={i} x={62 + (i % 5) * 57} y={62 + Math.floor(i / 5) * 62} width="44" height="48" rx="3"
          fill="currentColor" fillOpacity={[2, 6, 13].includes(i) ? 0.22 : 0.04} />
      ))}
    </>
  ),
}

/** Visuel de remplacement : dégradé, motif géométrique et icône. */
export function Placeholder({ motif, icon: Icon, warm, hint, className = '' }: {
  motif: Motif; icon: LucideIcon; warm?: boolean; hint?: string; className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative grid h-full w-full place-items-center overflow-hidden ${warm ? 'text-warm' : 'text-accent'} ${className}`}
      style={{ background: 'linear-gradient(150deg, color-mix(in srgb, currentColor 17%, var(--surface-solid)), var(--surface-solid) 78%)' }}
    >
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1.25" className="absolute inset-0 h-full w-full opacity-60">
        {shapes[motif]}
      </svg>
      <Icon strokeWidth={1.4} className="relative h-14 w-14 rounded-full bg-solid p-3.5 shadow-[0_0_0_1px_var(--line)]" />
      {import.meta.env.DEV && hint && (
        <span className="absolute bottom-2 left-2 rounded bg-solid px-1.5 py-0.5 font-mono text-[11px] text-muted">{hint}.jpg</span>
      )}
    </div>
  )
}

/** Couverture : photo en plein cadre, ou écrans de téléphone côte à côte s'ils sont en portrait. */
export function Cover({ photos, alt, imageKey, motif, icon, warm, eager }: {
  photos: Photo[]; alt: string; imageKey: string; motif: Motif; icon: LucideIcon; warm?: boolean; eager?: boolean
}) {
  if (!photos.length) return <Placeholder motif={motif} icon={icon} warm={warm} hint={imageKey} />
  const loading = eager ? 'eager' : 'lazy'
  const phones = photos.filter((p) => p.height > p.width * 1.7).slice(0, 3)
  if (photos[0].height > photos[0].width * 1.7 && phones.length === 3) {
    return (
      <div className="flex h-full w-full justify-center gap-[4%] overflow-hidden px-[7%] pt-[6%]" style={{ background: 'linear-gradient(150deg, var(--device-1), var(--device-2))' }}>
        {phones.map((p, i) => (
          <img key={p.src} src={p.src} width={p.width} height={p.height} loading={loading} alt={i ? '' : alt}
            className={`h-fit w-[27%] max-w-44 rounded-[9%/4.500%] ${i === 1 ? '' : 'mt-[7%]'}`} />
        ))}
      </div>
    )
  }
  const p = photos[0]
  return <img src={p.src} width={p.width} height={p.height} loading={loading} alt={alt} className={`h-full w-full object-cover ${p.width / p.height > 2 ? 'wide-shot' : p.width / p.height > 1.7 ? 'object-left-top' : ''}`} />
}
