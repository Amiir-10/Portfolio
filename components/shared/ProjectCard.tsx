'use client'

import { useCallback, useRef, useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { useTheme } from 'next-themes'

type Project = {
  title: string
  description: string
  tags: string[]
  image: string
  url?: string
}

interface ProjectCardProps {
  project: Project
  index: number
  getIsDragging: () => boolean
}

const darkGradients = [
  'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  'linear-gradient(135deg, #0d1117 0%, #1a2332 50%, #0d2137 100%)',
  'linear-gradient(135deg, #0a0a0f 0%, #1a1028 50%, #2a1040 100%)',
  'linear-gradient(135deg, #1a0a0a 0%, #2d1515 50%, #3d1010 100%)',
  'linear-gradient(135deg, #0a1a12 0%, #0d2818 50%, #103820 100%)',
]

const lightGradients = [
  'linear-gradient(135deg, #e8eaf6 0%, #c5cae9 50%, #9fa8da 100%)',
  'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 50%, #90caf9 100%)',
  'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 50%, #ce93d8 100%)',
  'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #f48fb1 100%)',
  'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 50%, #a5d6a7 100%)',
]

export function ProjectCard({ project, index, getIsDragging }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = !mounted || resolvedTheme === 'dark'
  const gradient = isDark
    ? darkGradients[index % darkGradients.length]
    : lightGradients[index % lightGradients.length]

  const handleMouseEnter = useCallback(() => {
    if (cardRef.current) cardRef.current.style.transition = 'transform 0.15s ease-out'
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (getIsDragging()) return
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = Math.max(-6, Math.min(6, ((y - centerY) / centerY) * -6))
    const rotateY = Math.max(-6, Math.min(6, ((x - centerX) / centerX) * 6))
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
  }, [getIsDragging])

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.transition = 'transform 0.5s ease-out'
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  }, [])

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
    >
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:border-[var(--accent-border)] hover:shadow-[0_0_20px_rgba(108,99,255,0.1)] transition-[border-color,box-shadow] duration-300"
        style={{ willChange: 'transform' }}
      >
        <div className="relative h-48" style={{ background: gradient }}>
          <div className="flex items-center gap-2 px-3 h-8 bg-black/10 border-b border-white/10 shrink-0">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#ff5f57]/40" />
              <span className="w-2 h-2 rounded-full bg-[#febc2e]/40" />
              <span className="w-2 h-2 rounded-full bg-[#28c840]/40" />
            </div>
            <div className="flex-1 flex justify-center">
              <span className="font-mono text-[10px] text-white/30 truncate">
                {project.url ? new URL(project.url).hostname : project.title.toLowerCase().replace(/\s+/g, '-') + '.dev'}
              </span>
            </div>
            <div className="w-[38px]" />
          </div>

          <div className="flex-1 flex items-center justify-center flex-wrap gap-2 px-4 py-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`font-mono text-[10px] px-2.5 py-1 rounded-full border ${
                  isDark
                    ? 'bg-white/10 border-white/15 text-white/80'
                    : 'bg-black/5 border-black/10 text-black/60'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 relative">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[var(--text-primary)] font-medium text-sm">{project.title}</h3>
            <div className="w-6 h-6 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center shrink-0 mt-0.5">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" className="text-accent" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <p className="text-[var(--text-secondary)] text-xs leading-relaxed mt-1.5 line-clamp-2">
            {project.description}
          </p>
        </div>
      </div>
    </motion.div>
  )

  if (project.url) {
    return <a href={project.url} target="_blank" rel="noopener noreferrer">{inner}</a>
  }
  return inner
}
