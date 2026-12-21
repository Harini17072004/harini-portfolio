import { useMemo, useState } from 'react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { ProjectCard } from '../projects/ProjectCard'
import { projects } from '../../data/projects'
import type { ProjectGroup } from '../../types/content'

const filters: Array<'All' | ProjectGroup> = [
  'All',
  'Personal Project',
  'Full Stack Project',
  'Machine Learning Project',
  'Open Source Contribution',
  'Internship Project',
  'Hackathon Project',
]

export function ProjectsSection() {
  const [active, setActive] = useState<(typeof filters)[number]>('All')

  const visible = useMemo(() => {
    if (active === 'All') return projects
    return projects.filter((p) => p.groups.includes(active))
  }, [active])

  return (
    <section id="projects" className="bg-surface-alt py-20 md:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Projects"
              title="Projects & work"
              description="Personal, ML/full-stack, and open-source ecosystem projects. Details are based on public repositories and marked clearly when verification is needed."
            />
            <p className="text-sm text-ink-500 lg:max-w-xs lg:text-right">
              {visible.length} shown • {projects.length} total
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-8 flex flex-wrap gap-2" aria-label="Project filters">
            {filters.map((f) => {
              const count = f === 'All' ? projects.length : projects.filter((p) => p.groups.includes(f)).length
              const isActive = active === f
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActive(f)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-200 hover:text-brand-700'
                  }`}
                  aria-pressed={isActive}
                >
                  {f} <span className={isActive ? 'text-blue-100' : 'text-ink-400'}>({count})</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.04} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-ink-600">
            No projects in this category yet. (Placeholder category — add when available.)
          </div>
        ) : null}
      </Container>
    </section>
  )
}
