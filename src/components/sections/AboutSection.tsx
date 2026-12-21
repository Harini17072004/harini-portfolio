import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { profile } from '../../data/profile'

const facts = [
  { label: 'Location', value: profile.location },
  { label: 'Education', value: 'B.Tech CSE (Data Science)' },
  { label: 'Focus', value: 'Python • Full-Stack • AI/ML' },
  { label: 'Email', value: profile.email },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="A developer focused on practical impact"
            description="I enjoy building useful products across Python, web, and AI/ML."
          />
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={0.05}>
            <div className="space-y-4 text-base leading-8 text-ink-700">
              {profile.about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {facts.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{item.label}</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-ink-900 break-words">{item.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
