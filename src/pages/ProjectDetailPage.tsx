import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Layers3, Target, Workflow } from 'lucide-react'
import { GitHubIcon, GitLabIcon } from '../components/ui/BrandIcons'
import { Container } from '../components/layout/Container'
import { Reveal } from '../components/ui/Reveal'
import { getProjectBySlug, projects } from '../data/projects'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) {
    return (
      <section className="py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Project not found</p>
          <h1 className="mt-3 text-3xl font-bold text-ink-900">This project page doesn't exist.</h1>
          <p className="mt-4 text-ink-600">The link may be outdated, or the project slug is incorrect.</p>
          <Link to="/#projects" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">
            <ArrowLeft size={16} aria-hidden="true" /> Back to projects
          </Link>
        </Container>
      </section>
    )
  }

  const screenshots = project.screenshots?.length
    ? project.screenshots
    : project.image
      ? [{ src: project.image.src, alt: project.image.alt, caption: 'Project visual' }]
      : []

  return (
    <section className="py-14 md:py-20" aria-label={project.title}>
      <Container>
        <Link to="/#projects" className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-brand-600 transition hover:text-brand-700">
          <ArrowLeft size={16} aria-hidden="true" /> Back to projects
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Reveal>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-accent-600 ring-1 ring-violet-100">{project.category}</span>
                {project.groups.map((g) => (
                  <span key={g} className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${g === 'Open Source Contribution' ? 'bg-slate-100 text-slate-700 ring-slate-200' : 'bg-blue-50 text-brand-700 ring-blue-100'}`}>{g}</span>
                ))}

              </div>

              <p className="mt-5 text-sm font-medium text-ink-500">
                {project.groups.includes('Open Source Contribution') ? 'Group / open-source reference (separate project)' : 'Personal project'}
              </p>

              <h1 className="mt-2 text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">{project.title}</h1>
              <p className="mt-5 text-lg leading-8 text-ink-700">{project.tagline}</p>
              <p className="mt-4 max-w-3xl text-base leading-7 text-ink-600">{project.description}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link) => {
                  const Icon = link.kind === 'github' ? GitHubIcon : link.kind === 'gitlab' ? GitLabIcon : ExternalLink
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-ink-900 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
                    >
                      <Icon size={16} aria-hidden="true" /> {link.label}
                    </a>
                  )
                })}
              </div>


            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg shadow-slate-200/50">
              <img
                src={project.image?.src ?? '/images/projects/loan-default.svg'}
                alt={project.image?.alt ?? project.title}
                className="aspect-[16/10] w-full object-cover"
                loading="eager"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Reveal delay={0.02} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100"><Target size={18} aria-hidden="true" /></span>
                <h2 className="text-lg font-semibold text-ink-900">Problem statement</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-ink-700">{project.problemStatement ?? 'To be verified.'}</p>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-accent-600 ring-1 ring-violet-100"><Layers3 size={18} aria-hidden="true" /></span>
                <h2 className="text-lg font-semibold text-ink-900">Objective</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-ink-700">{project.objective ?? 'To be verified.'}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"><Workflow size={18} aria-hidden="true" /></span>
                <h2 className="text-lg font-semibold text-ink-900">My role</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-ink-700">{project.role}</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-xl font-semibold text-ink-900">Key features</h2>
              <ul className="mt-5 space-y-3">
                {(project.features?.length ? project.features : project.highlights).map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-ink-700">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-xl font-semibold text-ink-900">Technology stack</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-sm text-ink-700">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="mt-8 text-base font-semibold text-ink-900">Architecture / workflow</h3>
              {project.architecture?.length ? (
                <ol className="mt-4 space-y-3">
                  {project.architecture.map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm leading-7 text-ink-700">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-ink-700">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-4 text-sm text-ink-600">Architecture/workflow details need verification.</p>
              )}
            </div>
          </Reveal>
        </div>

        <div className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Screenshots</p>
              <h2 className="mt-2 text-2xl font-bold text-ink-900">Project visuals</h2>
              <p className="mt-2 text-sm text-ink-600">Real repository screenshots are shown when available.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {screenshots.map((shot) => (
              <figure key={shot.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="bg-slate-100">
                  <img src={shot.src} alt={shot.alt} className="h-64 w-full object-cover object-top" loading="lazy" />
                </div>
                <figcaption className="px-4 py-3 text-xs leading-5 text-ink-600">{shot.caption ?? shot.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <p className="text-sm font-semibold text-ink-900">Other projects</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {projects.filter((p) => p.slug !== project.slug).map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
              >
                {p.title}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
