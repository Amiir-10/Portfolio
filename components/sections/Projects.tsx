'use client'

import { useCallback, useEffect, useRef } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures'
import { motion } from 'motion/react'
import { ProjectCard } from '@/components/shared/ProjectCard'
import content from '@/content.json'

export function Projects() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { dragFree: true, containScroll: 'trimSnaps', align: 'start' },
    [WheelGesturesPlugin()]
  )

  const isDragging = useRef(false)

  useEffect(() => {
    if (!emblaApi) return
    const onPointerDown = () => { isDragging.current = true }
    const onPointerUp = () => { setTimeout(() => { isDragging.current = false }, 50) }
    emblaApi.on('pointerDown', onPointerDown)
    emblaApi.on('pointerUp', onPointerUp)
    return () => {
      emblaApi.off('pointerDown', onPointerDown)
      emblaApi.off('pointerUp', onPointerUp)
    }
  }, [emblaApi])

  const getIsDragging = useCallback(() => isDragging.current, [])

  return (
    <section id="projects" className="py-24 md:py-32">
      <motion.div
        className="max-w-5xl mx-auto px-6 mb-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase mb-2">
          04 &mdash; Work
        </p>
        <div className="flex items-baseline justify-between">
          <h2 className="text-3xl font-medium tracking-tight text-[var(--text-primary)]">
            Selected Projects
          </h2>
          <span className="font-mono text-xs text-[var(--text-tertiary)]">
            {content.projects.length} projects
          </span>
        </div>
      </motion.div>

      <div
        className="overflow-hidden"
        style={{ paddingLeft: 'max(1.5rem, calc((100vw - 64rem) / 2 + 1.5rem))' }}
        ref={emblaRef}
      >
        <div className="flex gap-5">
          {content.projects.map((project, i) => (
            <div key={project.title} className="flex-[0_0_85vw] md:flex-[0_0_380px] min-w-0">
              <ProjectCard project={project} index={i} getIsDragging={getIsDragging} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
