import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { ease } from './Motion'

export interface Slide { src: string; width: number; height: number; caption: string }

/** Visionneuse sur <dialog> natif : focus piégé, Échap, flèches. Balayage latéral pour changer, vers le bas pour fermer. */
export function Lightbox({ slides, index, onChange, onClose }: {
  slides: Slide[]; index: number | null; onChange: (i: number) => void; onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = index !== null && index < slides.length

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!open && dialog.open) dialog.close()
    if (!open) document.documentElement.style.overflow = ''
    return () => { document.documentElement.style.overflow = '' }
  }, [open])

  const slide = open ? slides[index] : null
  const go = (d: number) => index !== null && onChange((index + d + slides.length) % slides.length)
  const control = 'grid h-13 w-13 place-items-center rounded-full bg-[#1f2937] text-white transition-colors hover:bg-[#374151]'

  return (
    <dialog
      ref={ref}
      aria-label="Photo agrandie"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white"
    >
      {slide && (
        <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 px-3 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-24">
          <div className="grid min-h-0 w-full flex-1 place-items-center">
          <AnimatePresence mode="wait" initial>
            <motion.img
              key={slide.src} src={slide.src} width={slide.width} height={slide.height} alt={slide.caption}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease }}
              drag dragDirectionLock dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={{ left: 0.3, right: 0.3, top: 0, bottom: 0.6 }}
              onDragEnd={(_, { offset: { x, y } }) => {
                if (y > 90 && y > Math.abs(x)) onClose()
                else if (slides.length > 1 && Math.abs(x) > 70) go(x < 0 ? 1 : -1)
              }}
              className="pointer-events-auto h-auto max-h-[calc(100dvh-12rem)] sm:max-h-[calc(100dvh-7rem)] w-auto max-w-full rounded-lg object-contain"
            />
          </AnimatePresence>
          </div>
          <p aria-live="polite" className="text-center">{slide.caption} <span className="ml-2 font-mono text-sm text-[#cbd5e1] tabular-nums">{index! + 1}/{slides.length}</span></p>
          <div className="pointer-events-auto flex gap-4 sm:gap-3">
            {slides.length > 1 && <button type="button" onClick={() => go(-1)} aria-label="Photo précédente" className={`${control} sm:fixed sm:top-1/2 sm:left-5`}><ChevronLeft size={24} /></button>}
            {slides.length > 1 && <button type="button" onClick={() => go(1)} aria-label="Photo suivante" className={`${control} sm:fixed sm:top-1/2 sm:right-5`}><ChevronRight size={24} /></button>}
            <a href={slide.src} target="_blank" rel="noreferrer" aria-label="Ouvrir l’image en taille réelle" className={`${control} sm:fixed sm:top-5 sm:right-21`}><Maximize2 size={20} /></a>
            <button type="button" onClick={onClose} aria-label="Fermer" className={`${control} sm:fixed sm:top-5 sm:right-5`}><X size={24} /></button>
          </div>
        </div>
      )}
    </dialog>
  )
}
