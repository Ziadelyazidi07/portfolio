import type { ComponentPropsWithoutRef, PointerEvent } from 'react'

/** Position du curseur : éclaire la bordure et incline les cartes `.lift` en 3D. */
export function trackPointer(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`)
  // Les grandes cartes s'inclinent moins, pour un déplacement visuel comparable.
  const max = Math.min(8, 2600 / box.width)
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * max}deg`)
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * max}deg`)
}

interface Props extends ComponentPropsWithoutRef<'div'> {
  warm?: boolean
  lift?: boolean
}

export function Card({ warm, lift, className = '', ...rest }: Props) {
  return (
    <div
      {...rest}
      onPointerMove={trackPointer}
      className={`card ${warm ? 'warm' : ''} ${lift ? 'lift' : ''} ${className}`}
    />
  )
}
