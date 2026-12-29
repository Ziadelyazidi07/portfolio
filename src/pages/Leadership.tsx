import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'
import { Card } from '../components/Card'
import { DevNote } from '../components/DevNote'
import { Lightbox, type Slide } from '../components/Lightbox'
import { Reveal } from '../components/Motion'
import { PageHeader } from '../components/Ui'
import { Cover } from '../components/Visual'
import { engagements } from '../data/portfolioData'
import { captionFor, photosFor } from '../lib/media'

export default function Leadership() {
  const track = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 65%', 'end 65%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  const [slides, setSlides] = useState<Slide[]>([])
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <PageHeader title="Vie associative & leadership">Du BDE au Rotary, j’ai appris à réunir des gens autour d’un projet, à tenir un calendrier et à passer le relais.</PageHeader>
      <div className="wrap-page">
        <h2 className="sr-only">Mes engagements</h2>
        <ol ref={track} className="relative space-y-10 pl-7 sm:pl-12">
          <li aria-hidden="true" className="absolute inset-y-0 left-1.5 w-px bg-line sm:left-3">
            <motion.div className="h-full w-full origin-top bg-warm" style={{ scaleY: progress }} />
          </li>
          {engagements.map((e) => {
            const photos = photosFor(e.imageKey)
            const image = <Cover photos={photos} alt={e.organisation} imageKey={e.imageKey} motif={e.motif} icon={e.icon} warm />
            return (
              <li key={e.organisation} className="relative">
                <span aria-hidden="true" className="absolute top-8 -left-7 ml-[1.5px] h-2.5 w-2.5 rotate-45 bg-warm shadow-[0_0_0_5px_var(--bg)] sm:-left-12 sm:ml-[7.5px]" />
                <Reveal>
                  <Card warm className="grid overflow-hidden md:grid-cols-[1fr_1.35fr]">
                    {photos.length ? (
                      <button type="button" aria-label={`Voir les photos : ${e.organisation}`} className="aspect-[16/10] overflow-hidden md:aspect-auto md:max-h-96 md:min-h-60"
                        onClick={() => { setSlides(photos.map((p) => ({ ...p, caption: captionFor(p, e.imageKey, e.organisation) }))); setOpen(0) }}>
                        {image}
                      </button>
                    ) : <div className="aspect-[16/10] md:aspect-auto md:min-h-60">{image}</div>}
                    <div className="flex flex-col justify-center p-5 sm:p-8">
                      <h3 className="text-[1.35rem] leading-snug font-bold sm:text-2xl">{e.organisation}</h3>
                      <p className="mt-1.5 text-lg text-warm">{e.role}</p>
                      {e.period && <p className="mt-1 font-mono text-[13px] text-muted">{e.period}</p>}
                      <DevNote>{e.devNote}</DevNote>
                      <p className="mt-4">{e.description}</p>
                      {e.highlights && (
                        <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-muted sm:grid-cols-2">
                          {e.highlights.map((h) => <li key={h} className="border-l-2 border-warm/50 pl-3">{h}</li>)}
                        </ul>
                      )}
                    </div>
                  </Card>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
      <Lightbox slides={slides} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  )
}
