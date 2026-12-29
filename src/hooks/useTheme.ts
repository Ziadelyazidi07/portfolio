import { useCallback, useState } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', next ? '#070d1c' : '#f2f5fc')
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch { /* stockage indisponible : le choix vaut pour cette visite */ }
    setDark(next)
  }, [])
  return { dark, toggle }
}
