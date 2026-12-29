import { useCallback, useState } from 'react'
import { flushSync } from 'react-dom'

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark')
    const apply = () => {
      document.documentElement.classList.toggle('dark', next)
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', next ? '#080e1d' : '#f4f6fb')
      flushSync(() => setDark(next))
    }
    // Fondu natif quand le navigateur le propose, sinon changement direct.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !reduced) document.startViewTransition(apply)
    else apply()
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch { /* stockage indisponible : le choix vaut pour cette visite */ }
  }, [])
  return { dark, toggle }
}
