'use client'

import { motion } from 'motion/react'
import { BorderBeam } from '@/components/ui/border-beam'
import { CountUp } from '@/components/ui/CountUp'
import content from '@/content.json'

const ease = [0.22, 1, 0.36, 1] as const
const viewport = { once: false, margin: '-80px' as const, amount: 0.3 as const }

export function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.8, ease }}
          className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase mb-2"
        >
          02 &mdash; About
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="text-3xl font-medium tracking-tight mb-12 text-[var(--text-primary)]/90"
        >
          {content.about.headline}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            {content.about.bio.map((paragraph: string, i: number) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewport}
                transition={{ duration: 1 + i * 0.15, ease, delay: 0.2 + i * 0.15 }}
                className="text-[var(--text-secondary)] leading-relaxed text-[15px]"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.9, ease, delay: 0.4 }}
              className="flex gap-4 pt-2 flex-wrap"
            >
              {content.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="px-4 py-2 bg-[var(--accent-muted)] border border-[var(--border)] rounded-lg"
                >
                  <CountUp
                    target={stat.number}
                    className="text-accent font-mono text-sm font-medium"
                  />
                  <span className="text-[var(--text-tertiary)] text-xs ml-2">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 1, ease, delay: 0.25 }}
            className="relative rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] aspect-[4/3] flex items-center justify-center"
          >
            <img
              src="/og-image.png"
              alt={content.meta.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <BorderBeam size={200} duration={8} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
