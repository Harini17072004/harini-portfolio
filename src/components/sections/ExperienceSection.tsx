import { Briefcase, BookOpen, Code2, Sparkles } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Stagger, StaggerItem } from '../../motion'
import { experiences } from '../../data/experience'

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-24 bg-surface">
      <Container>
        <Reveal variant="fadeSlideUp">
          <SectionHeading
            eyebrow="Experience"
            title="Internships &amp; training"
            description="Practical internships and foundational training are shown separately. Dates and details are marked when not verified."
          />
        </Reveal>

        <Reveal variant="fadeSlideUp" delay={0.1}>
          <Stagger each={0.08}>
            <div className="mt-12 space-y-6">
              {experiences.map((item) => {
                const Icon = item.type === 'Internship' ? Briefcase : BookOpen
                const isInternship = item.type === 'Internship'

                return (
                  <StaggerItem key={`${item.organization}-${item.title}`} variant="default">
                    <article className="group relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden">
                      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-brand-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                        <div className="flex gap-4">
                          <div className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${isInternship ? 'bg-blue-50 text-brand-600 ring-blue-100' : 'bg-violet-50 text-accent-600 ring-violet-100'} group-hover:scale-105 transition-transform duration-300`}>
                            <Icon size={20} aria-hidden="true" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${isInternship ? 'bg-blue-50 text-brand-700 ring-1 ring-blue-100' : 'bg-violet-50 text-accent-600 ring-1 ring-violet-100'} group-hover:bg-blue-100 group-hover:text-brand-800 transition-colors`}>
                                {item.type}
                              </span>
                              <span className="text-xs text-ink-500">{item.period}</span>
                            </div>
                            <h3 className="mt-3 text-xl font-semibold text-ink-900">{item.title}</h3>
                            <p className="mt-1 text-sm font-medium text-ink-700">{item.organization}</p>
                            <p className="mt-3 max-w-3xl text-sm leading-7 text-ink-600">{item.description}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                            <Sparkles size={14} className="text-brand-500" aria-hidden="true" />
                            Responsibilities / activities
                          </h4>
                          <ul className="mt-3 space-y-2">
                            {item.responsibilities.map((r) => (
                              <li key={r} className="flex gap-3 text-sm leading-6 text-ink-700">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                            <Code2 size={14} className="text-brand-500" aria-hidden="true" />
                            Technologies &amp; tools
                          </h4>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.technologies.map((t) => (
                              <span key={t} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-ink-700 group-hover:border-brand-300 group-hover:bg-brand-50 group-hover:text-brand-700 transition-colors">
                                <span className="h-1 w-1 rounded-full bg-brand-500" aria-hidden="true" />
                                {t}
                              </span>
                            ))}
                          </div>
                          <h4 className="mt-5 flex items-center gap-2 text-sm font-semibold text-ink-900">
                            <Sparkles size={14} className="text-emerald-500" aria-hidden="true" />
                            Skills gained
                          </h4>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.skillsGained.map((s) => (
                              <span key={s} className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100 group-hover:bg-emerald-100 transition-colors">
                                <span className="h-1 w-1 rounded-full bg-emerald-500" aria-hidden="true" />
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  </StaggerItem>
                )
              })}
            </div>
          </Stagger>
        </Reveal>
      </Container>
    </section>
  )
}