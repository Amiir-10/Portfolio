'use client'

import { motion } from 'motion/react'
import { Spotlight } from '@/components/ui/spotlight'
import content from '@/content.json'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay },
})

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[var(--bg-primary)]">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#6c63ff" />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        <motion.p
          {...fadeUp(0.1)}
          className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-5"
        >
          Hello, world.
        </motion.p>

        <motion.h1
          {...fadeUp(0.25)}
          className="text-[clamp(40px,8vw,72px)] font-medium leading-[1.05] tracking-tight mb-4"
        >
          {content.meta.name}
          <br />
          <span className="text-[var(--text-tertiary)]">&mdash; builds things</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.4)}
          className="text-base text-[var(--text-secondary)] leading-relaxed mb-10 max-w-md mx-auto"
        >
          {content.meta.title}
        </motion.p>

        <motion.div {...fadeUp(0.55)} className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-accent text-white text-sm font-medium rounded-md hover:bg-accent/90 transition-colors duration-200"
          >
            View Projects
          </button>
          <a
            href={`https://wa.me/${content.meta.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-transparent text-[var(--text-secondary)] text-sm border border-[var(--border-hover)] rounded-md hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-all duration-200"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border border-[var(--border-hover)] rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-[var(--text-tertiary)] rounded-full" />
        </motion.div>
      </motion.div>

      <span className="absolute bottom-8 right-6 font-mono text-[10px] text-[var(--text-tertiary)] tracking-widest">
        01 / HERO
      </span>
    </section>
  )
}
