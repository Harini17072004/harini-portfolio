import { Briefcase, BookOpen } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { experiences } from '../../data/experience'

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Internships & training"
            description="Practical internships and foundational training are shown separately. Dates and details are marked when not verified."
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {experiences.map((item, i) => {
            const Icon = item.type === 'Internship' ? Briefcase : BookOpen
            const isInternship = item.type === 'Internship'
            return (
              <Reveal key={`${item.organization}-${item.title}`} delay={i * 0.05}>
                <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
                  <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-brand-500 to-accent-500" aria-hidden="true" />
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex gap-4">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${isInternship ? 'bg-blue-50 text-brand-600 ring-blue-100' : 'bg-violet-50 text-accent-600 ring-violet-100'}`}>
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${isInternship ? 'bg-blue-50 text-brand-700 ring-1 ring-blue-100' : 'bg-violet-50 text-accent-600 ring-1 ring-violet-100'}`}>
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
                      <h4 className="text-sm font-semibold text-ink-900">Responsibilities / activities</h4>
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
                      <h4 className="text-sm font-semibold text-ink-900">Technologies & tools</h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.technologies.map((t) => (
                          <span key={t} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-ink-700">{t}</span>
                        ))}
                      </div>
                      <h4 className="mt-5 text-sm font-semibold text-ink-900">Skills gained</h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.skillsGained.map((s) => (
                          <span key={s} className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
