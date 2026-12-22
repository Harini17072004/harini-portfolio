import { useSearchParams } from 'react-router-dom'
import { Code2, Database, Globe, Brain, Wrench, ArrowRight } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Stagger, StaggerItem } from '../../motion'
import { skillGroups, skills } from '../../data/skills'
import { getProjectCountForSkill } from '../../lib/skillProjectMap'
import { SkillProjectNetwork } from '../skills/SkillProjectNetwork'

const icons = [Code2, Globe, Wrench, Database, Brain, Wrench]

export function SkillsSection() {
  const [searchParams] = useSearchParams()
  const skill = searchParams.get('skill')

  // The URL search parameter is the single source of truth for selected skill
  // If skill is present and valid, we use it directly; otherwise no skill selected
  const selectedSkillId = skill && skills.some((s) => s.id === skill) ? skill as import('../../types/content').SkillId : null

  // Skill count from canonical relationships
  const selectedSkill = selectedSkillId ? skills.find((s) => s.id === selectedSkillId) ?? null : null
  const selectedCount = selectedSkill ? getProjectCountForSkill(selectedSkillId) : 0

  return (
    <section id="skills" className="py-20 md:py-24 bg-surface">
      <Container>
        <Reveal variant="fadeSlideUp">
          <SectionHeading
            eyebrow="Skills"
            title="Technical skills"
            description="A practical toolkit across development, data, and AI/ML fundamentals. Select a skill to see associated projects."
          />
        </Reveal>

        {/* Bento-style skill groups grid */}
        <Reveal variant="fadeSlideUp" delay={0.1}>
          <Stagger each={0.06}>
            {skillGroups.map((group, idx) => {
              const Icon = icons[idx % icons.length]
              const groupSkills = group.items
              const totalProjects = groupSkills.reduce((sum, s) => sum + getProjectCountForSkill(s.id), 0)

              return (
                <StaggerItem key={group.category} variant="default">
                  <article className="group relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden">
                    {/* Accent top border */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

                    {/* Category header */}
                    <div className="flex items-center gap-3 mb-5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-100 to-accent-100 text-brand-600 ring-1 ring-brand-200/50 group-hover:scale-105 transition-transform duration-300">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-ink-900 truncate">{group.category}</h3>
                        <p className="mt-0.5 text-sm text-ink-500">{groupSkills.length} skills · {totalProjects} project{totalProjects !== 1 ? 's' : ''}</p>
                      </div>
                    </div>

                    {/* Skill badges */}
                    <div className="flex flex-wrap gap-2" role="group" aria-label={`${group.category} skills`}>
                      {group.items.map((skill) => {
                        const count = getProjectCountForSkill(skill.id)
                        const isSelected = selectedSkillId === skill.id
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            className={`
                              inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200
                              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2
                              ${isSelected
                                ? 'border-brand-300 bg-brand-600 text-white shadow-sm ring-2 ring-brand-500/20'
                                : 'border-slate-200 bg-slate-50 text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
                              }
                            `}
                            onClick={() => {
                              window.location.href = `/?skill=${skill.id}#projects`
                            }}
                            aria-pressed={isSelected}
                            aria-label={`${skill.name}: ${count} project${count !== 1 ? 's' : ''}${isSelected ? ' (selected)' : ''}`}
                          >
                            <span className="truncate max-w-[140px]">{skill.name}</span>
                            <span className={`ml-1 text-[10px] font-medium ${isSelected ? 'text-brand-100' : 'text-ink-600'}`}>
                              ({count})
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    {/* Decorative corner accent */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true">
                      <ArrowRight size={16} className="text-brand-400" />
                    </div>
                  </article>
                </StaggerItem>
              )
            })}
          </Stagger>
        </Reveal>

        {/* Selected skill info panel */}
        {selectedSkill && (
          <Reveal variant="fadeSlideUp" delay={0.3}>
            <div className="mt-8 rounded-2xl border border-brand-200 bg-brand-50 p-5" role="status" aria-live="polite">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-600" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
                <div>
                  <p className="text-sm font-medium text-brand-800">
                    {selectedSkill.name}: {selectedCount} associated project{selectedCount !== 1 ? 's' : ''}
                  </p>
                  <p className="mt-1 text-sm text-brand-700">
                    <a href={`/?skill=${selectedSkill.id}#projects`} className="underline hover:text-brand-600">View all related projects</a>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal variant="fadeSlideUp" delay={0.35}>
          <SkillProjectNetwork
            selectedSkillId={selectedSkillId}
            onSelectSkill={(id) => {
              if (id) {
                window.location.href = `/?skill=${id}#skills`
              } else {
                window.location.href = '/#skills'
              }
            }}
          />
        </Reveal>

        {/* View all related projects - restored from original for accessibility and navigation */}
        <Reveal variant="fadeSlideUp" delay={0.4}>
          <div className="mt-10">
            <p className="text-sm font-medium text-ink-700 mb-3">View all related projects</p>
            <div className="flex flex-wrap gap-2" role="list" aria-label="All skills with project counts">
              {skills.map((skill) => {
                const count = getProjectCountForSkill(skill.id)
                return (
                  <a
                    key={`projects-${skill.id}`}
                    href={`/?skill=${skill.id}#projects`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                    aria-label={`View all ${skill.name} related projects (${count})`}
                    role="listitem"
                    style={{ textDecoration: 'none' }}
                  >
                    <ArrowRight size={14} aria-hidden="true" />
                    {skill.name}
                    <span className="ml-1 text-[10px] font-normal text-ink-600">({count})</span>
                  </a>
                )
              })}
            </div>
          </div>
        </Reveal>

        <p className="sr-only">
          {selectedSkill ? `${selectedSkill.name}: ${selectedCount} associated projects.` : 'No skill selected.'}
        </p>
      </Container>
    </section>
  )
}