import { Code2, Database, Globe, Brain, Wrench } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { skillGroups } from '../../data/skills'

const icons = [Code2, Globe, Wrench, Database, Brain, Wrench]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Technical skills"
            description="A practical toolkit across development, data, and AI/ML fundamentals."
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
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-ink-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
