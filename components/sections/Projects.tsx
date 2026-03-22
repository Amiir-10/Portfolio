import { SectionWrapper } from '@/components/shared/SectionWrapper'
import { ProjectCard } from '@/components/shared/ProjectCard'
import content from '@/content.json'

type Project = {
  title: string
  description: string
  tags: string[]
  image: string
  url?: string
  featured: boolean
}

export function Projects() {
  const featured = content.projects.filter((p: Project) => p.featured)
  const rest = content.projects.filter((p: Project) => !p.featured)

  return (
    <SectionWrapper id="projects">
      <div className="flex items-baseline justify-between mb-10">
        <div>
          <p className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase mb-2">
            04 &mdash; Work
          </p>
          <h2 className="text-3xl font-medium tracking-tight text-white/90">
            Selected Projects
          </h2>
        </div>
        <span className="text-white/20 text-xs font-mono">{content.projects.length} projects</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {featured.map((project: Project, i: number) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
        {rest.map((project: Project, i: number) => (
          <ProjectCard key={project.title} project={project} index={featured.length + i} />
        ))}
      </div>
    </SectionWrapper>
  )
}
