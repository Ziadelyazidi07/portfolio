import { useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

/** Avancement de lecture de 0 à 1, recalculé aussi quand la hauteur de la page change. */
export function useReadingProgress() {
  const value = useMotionValue(0)
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      value.set(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    update()
    const resize = new ResizeObserver(update)
    resize.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [value])
  return useSpring(value, { stiffness: 220, damping: 34, mass: 0.4 })
}
