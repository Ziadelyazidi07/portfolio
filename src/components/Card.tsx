import type { ComponentPropsWithoutRef } from 'react'

export function Card({ lift, className = '', ...rest }: ComponentPropsWithoutRef<'div'> & { lift?: boolean }) {
  return <div {...rest} className={`card ${lift ? 'lift' : ''} ${className}`} />
}
