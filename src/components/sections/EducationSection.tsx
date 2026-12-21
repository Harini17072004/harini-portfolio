import { GraduationCap, MapPin } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { education } from '../../data/education'

export function EducationSection() {
  return (
    <section id="education" className="bg-surface-alt py-20 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Education" title="Academic background" description="My academic foundation in computer science and data science." />
        </Reveal>
        <div className="mt-10 space-y-6">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.06}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-violet-50 text-brand-600 ring-1 ring-brand-100">
                      <GraduationCap size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ink-900">{item.degree}</h3>
                      <p className="mt-1 text-sm font-medium text-brand-700">{item.field}</p>
                      <p className="mt-3 text-sm leading-6 text-ink-700">{item.institution}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500">
                        <MapPin size={14} aria-hidden="true" /> {item.location}
                      </p>
                      {item.note ? <p className="mt-3 text-xs text-amber-700">{item.note}</p> : null}
                    </div>
                  </div>
                  <div className="flex items-start gap-3 md:flex-col md:items-end md:gap-2">
                    <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1.5 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
                      CGPA: {item.cgpa}
                    </span>
                    <p className="text-sm text-ink-500">{item.period}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
