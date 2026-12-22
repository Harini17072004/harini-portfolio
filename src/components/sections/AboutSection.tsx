import { MapPin, Mail, BookOpen, Code2 } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { profile } from '../../data/profile'

const facts = [
  { label: 'Location', value: profile.location, icon: MapPin },
  { label: 'Education', value: 'B.Tech CSE (Data Science)', icon: BookOpen },
  { label: 'Focus', value: 'Python • Full-Stack • AI/ML', icon: Code2 },
  { label: 'Email', value: profile.email, icon: Mail },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24 bg-surface">
      <Container>
        <Reveal variant="fadeSlideUp">
          <SectionHeading
            eyebrow="About"
            title="A developer focused on practical impact"
            description="I enjoy building useful products across Python, web, and AI/ML."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal variant="fadeSlideUp" delay={0.1}>
            <div className="space-y-5 text-base leading-8 text-ink-700">
              {profile.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </Reveal>

          <Reveal variant="fadeSlideUp" delay={0.15}>
            <div className="grid gap-4 sm:grid-cols-2">
              {facts.map((item) => {
                const Icon = item.icon
                return (
                  <article key={item.label} className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-100 to-accent-100 text-brand-600 ring-1 ring-brand-200/50 group-hover:scale-105 transition-transform duration-300">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{item.label}</p>
                        <p className="mt-1.5 text-sm font-medium leading-6 text-ink-900 break-words">{item.value}</p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}