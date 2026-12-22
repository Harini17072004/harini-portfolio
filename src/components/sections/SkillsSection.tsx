import { useSearchParams } from 'react-router-dom'
import { Code2, Database, Globe, Brain, Wrench, ArrowRight } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { skillGroups, skills } from '../../data/skills'
import { getProjectCountForSkill } from '../../lib/skillProjectMap'

const icons = [Code2, Globe, Wrench, Database, Brain, Wrench]

export function SkillsSection() {
  const { skill } = useSearchParams()

  // The URL search parameter is the single source of truth for selected skill
  // If skill is present and valid, we use it directly; otherwise no skill selected
  const selectedSkillId = skill && skills.some((s) => s.id === skill) ? skill as import('../../types/content').SkillId : null

  // Skill count from canonical relationships
  const selectedSkill = selectedSkillId ? skills.find((s) => s.id === selectedSkillId) ?? null : null
  const selectedCount = selectedSkill ? getProjectCountForSkill(selectedSkillId) : 0

  return (
    <section id="skills" className="py-20 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Technical skills"
            description="A practical toolkit across development, data, and AI/ML fundamentals. Select a skill to see associated projects."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <Reveal key={group.category} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-ink-900">{group.category}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const count = getProjectCountForSkill(skill.id)
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
                            selectedSkillId === skill.id
                              ? 'border-brand-300 bg-brand-600 text-white shadow-sm'
                              : 'border-slate-200 bg-slate-50 text-ink-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700'
                          }`}
                        >
                          <span>{skill.name}</span>
                          <span className="ml-1 text-[10px] font-normal text-ink-400">({count})</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* View all related projects links */}
        <div className="mt-6 mb-4">
          <p className="text-sm font-medium text-ink-700 mb-3">View all related projects</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => {
              const count = getProjectCountForSkill(skill.id)
              return (
                <a
                  key={`projects-${skill.id}`}
                  href={`/?skill=${skill.id}#projects`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                  aria-label={`View all ${skill.name} related projects (${count})`}
                  style={{ textDecoration: 'none' }}
                >
                  <ArrowRight size={14} aria-hidden="true" />
                  {skill.name}
                  <span className="ml-1 text-[10px] font-normal text-ink-400">({count})</span>
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-6 mb-4">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => {
              const count = getProjectCountForSkill(skill.id)
              return (
                <a
                  key={skill.id}
                  href={`/?skill=${skill.id}#skills`}
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                    selectedSkillId === skill.id ? 'border-brand-300 bg-brand-600 text-white' : 'border-slate-200 bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700'
                  }"
                  aria-label={`Select ${skill.name} skill (/?skill=${skill.id}#skills)`}
                  style={{ textDecoration: 'none' }}
                >
                  {skill.name}
                  <span className="ml-1 text-[10px] font-normal text-ink-400">({count})</span>
                </a>
              )
            })}
          </div>
        </div>

        <p className="sr-only">
          {selectedSkill ? `${selectedSkill.name}: ${selectedCount} associated projects.` : 'No skill selected.'}
        </p>
      </Container>
    </section>
  )
}
