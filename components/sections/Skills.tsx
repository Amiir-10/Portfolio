'use client'

import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { Marquee } from '@/components/ui/marquee'
import content from '@/content.json'

type SkillBadgeProps = { name: string; color: string }

function SkillBadge({ name, color }: SkillBadgeProps) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg hover:border-accent/30 hover:bg-accent/5 transition-all duration-200">
      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
      <span className="text-[var(--text-secondary)] text-xs font-medium whitespace-nowrap">{name}</span>
    </div>
  )
}

const half = Math.ceil(content.skills.marquee.length / 2)
const row1 = content.skills.marquee.slice(0, half)
const row2 = content.skills.marquee.slice(half)

export function Skills() {
  return (
    <SectionWrapper id="skills" className="overflow-hidden">
      <p className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase mb-2">
        03 &mdash; Skills
      </p>
      <h2 className="text-3xl font-medium tracking-tight mb-10 text-[var(--text-primary)]">
        Tech Stack
      </h2>

      <div className="relative mb-10 space-y-3">
        <div style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)' }}>
          <Marquee pauseOnHover className="[--duration:25s] [--gap:12px]">
            {row1.map((skill) => <SkillBadge key={skill.name} {...skill} />)}
          </Marquee>
        </div>
        <div style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)' }}>
          <Marquee reverse pauseOnHover className="[--duration:30s] [--gap:12px]">
            {row2.map((skill) => <SkillBadge key={skill.name} {...skill} />)}
          </Marquee>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {content.skills.categories.map((cat: { label: string; items: string[] }) => (
          <div
            key={cat.label}
            className="p-5 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl hover:border-accent/25 transition-colors duration-300 group"
          >
            <p className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase mb-3 group-hover:text-accent/80 transition-colors">
              {cat.label}
            </p>
            <p className="text-[var(--text-secondary)] text-xs leading-relaxed">
              {cat.items.join(' \u00B7 ')}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
