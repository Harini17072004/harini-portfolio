import { ExternalLink, GitBranch } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { GitHubIcon, GitLabIcon } from '../ui/BrandIcons'
import { contributions } from '../../data/contributions'
import { profile } from '../../data/profile'

export function ContributionsSection() {
  const github = profile.socials.find((s) => s.kind === 'github')
  const gitlab = profile.socials.find((s) => s.kind === 'gitlab')

  return (
    <section id="contributions" className="bg-surface-alt py-20 md:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Open Source"
              title="Profiles & ecosystem work"
              description="Explore my personal projects and repositories on GitHub and GitLab."
            />
            <div className="flex flex-wrap gap-3">
              {github ? (
                <a href={github.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-ink-700 shadow-sm hover:border-brand-200 hover:text-brand-700">
                  <GitHubIcon size={16} /> GitHub Profile
                </a>
              ) : null}
              {gitlab ? (
                <a href={gitlab.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-ink-700 shadow-sm hover:border-brand-200 hover:text-brand-700">
                  <GitLabIcon size={16} /> GitLab Profile
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 space-y-5">
          {contributions.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-accent-600 ring-1 ring-violet-100">
                      <GitBranch size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-ink-900">{item.title}</h3>
                      </div>
                      <p className="mt-1 text-sm font-medium text-brand-700">{item.context}</p>
                      <p className="mt-3 text-sm leading-7 text-ink-600">{item.description}</p>

                      {item.evidencePoints?.length ? (
                        <ul className="mt-4 space-y-2">
                          {item.evidencePoints.map((point) => (
                            <li key={point} className="flex gap-3 text-sm leading-6 text-ink-700">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                              <span className="break-words">{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                    </div>
                  </div>

                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-brand-600 transition hover:border-brand-200 hover:bg-brand-50"
                    >
                      View <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
