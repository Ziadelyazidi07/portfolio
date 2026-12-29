import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { ease } from './Motion'

export interface Slide { src: string; width: number; height: number; caption: string }

/** Visionneuse sur <dialog> natif : focus piégé, Échap, flèches et balayage. */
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
  const control = 'grid h-12 w-12 place-items-center rounded-full bg-[#14213f] text-white transition-colors hover:bg-[#2860e6]'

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
        <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-4 sm:px-24">
          <AnimatePresence mode="wait" initial>
            <motion.img
              key={slide.src} src={slide.src} width={slide.width} height={slide.height} alt={slide.caption}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease }}
              drag={slides.length > 1 ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.3}
              onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 80) go(info.offset.x < 0 ? 1 : -1) }}
              className="pointer-events-auto h-auto max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-lg object-contain"
            />
          </AnimatePresence>
          <p aria-live="polite" className="text-center">{slide.caption} <span className="ml-2 font-mono text-sm text-[#b6c3e0]">{index! + 1}/{slides.length}</span></p>
          <div className="pointer-events-auto flex gap-3">
            {slides.length > 1 && <button type="button" onClick={() => go(-1)} aria-label="Photo précédente" className={`${control} sm:fixed sm:top-1/2 sm:left-5`}><ChevronLeft /></button>}
            {slides.length > 1 && <button type="button" onClick={() => go(1)} aria-label="Photo suivante" className={`${control} sm:fixed sm:top-1/2 sm:right-5`}><ChevronRight /></button>}
            <button type="button" onClick={onClose} aria-label="Fermer" className={`${control} sm:fixed sm:top-5 sm:right-5`}><X /></button>
          </div>
        </div>
      )}
    </dialog>
  )
}
