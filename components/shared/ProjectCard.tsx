'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

type Project = {
  title: string
  description: string
  tags: string[]
  image: string
  url?: string
  featured: boolean
}

const gradients = [
  'from-[#1a1a2e] via-[#16213e] to-[#0f3460]',
  'from-[#0d1117] via-[#1a2332] to-[#0d2137]',
  'from-[#0a0a0f] via-[#1a1028] to-[#2a1040]',
]

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const gradient = gradients[index % gradients.length]

  const card = (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      whileHover={{ y: -5, scale: 1.01 }}
      className={cn(
        'relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-card)] group cursor-pointer',
        'hover:border-accent/30 transition-colors duration-300',
        project.featured ? 'md:col-span-2' : 'col-span-1'
      )}
    >
      <div className={cn('relative overflow-hidden', project.featured ? 'h-52' : 'h-44')}>
        {project.image ? (
          <Image src={project.image} alt={project.title} fill className="object-cover" />
        ) : (
          <div className={cn('w-full h-full bg-gradient-to-br flex flex-col', gradient)}>
            <div className="flex items-center gap-2 px-3 h-8 bg-[var(--bg-secondary)]/30 border-b border-[var(--border)] shrink-0">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ff5f57]/40" />
                <span className="w-2 h-2 rounded-full bg-[#febc2e]/40" />
                <span className="w-2 h-2 rounded-full bg-[#28c840]/40" />
              </div>
              <div className="flex-1 flex justify-center">
                <span className="font-mono text-[10px] text-[var(--text-tertiary)] truncate">
                  {project.url ? new URL(project.url).hostname : project.title.toLowerCase().replace(/\s+/g, '-') + '.dev'}
                </span>
              </div>
              <div className="w-[38px]" />
            </div>
            <div className="flex-1 flex items-center justify-center px-4">
              <span className="font-mono text-[clamp(24px,4vw,40px)] text-[var(--text-tertiary)]/20 uppercase tracking-widest text-center leading-tight select-none">
                {project.title}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/90 via-[var(--bg-primary)]/40 to-transparent flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-accent/15 border border-accent/25 text-accent text-[10px] rounded font-mono tracking-wide">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-[var(--text-primary)] font-medium text-sm mb-1">{project.title}</h3>
        <p className="text-[var(--text-secondary)] text-xs leading-relaxed">{project.description}</p>
      </div>

      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
          <path d="M2 10L10 2M10 2H4M10 2V8" stroke="#a09cff" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
    </motion.div>
  )

  if (project.url) {
    return <a href={project.url} target="_blank" rel="noopener noreferrer">{card}</a>
  }
  return card
}
