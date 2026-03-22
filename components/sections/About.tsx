'use client'

import { motion } from 'motion/react'
import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { BorderBeam } from '@/components/ui/border-beam'
import content from '@/content.json'

export function About() {
  return (
    <SectionWrapper id="about">
      <p className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase mb-2">
        02 &mdash; About
      </p>
      <h2 className="text-3xl font-medium tracking-tight mb-12 text-white/90">
        {content.about.headline}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          {content.about.bio.map((paragraph: string, i: number) => (
            <p key={i} className="text-white/55 leading-relaxed text-[15px]">
              {paragraph}
            </p>
          ))}

          <div className="flex gap-4 pt-2 flex-wrap">
            {content.about.stats.map((stat: { label: string; value: string }) => (
              <div
                key={stat.label}
                className="px-4 py-2 bg-white/[0.04] border border-white/[0.07] rounded-lg"
              >
                <span className="text-accent font-mono text-sm font-medium">{stat.value}</span>
                <span className="text-white/35 text-xs ml-2">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative rounded-xl overflow-hidden border border-white/[0.07] bg-[var(--bg-card)] aspect-[4/3] flex items-center justify-center"
        >
          <img
            src="/og-image.png"
            alt={content.meta.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <BorderBeam size={200} duration={8} />
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
