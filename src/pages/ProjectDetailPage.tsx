import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ExternalLink, Layers3, Target, Workflow, Sparkles } from 'lucide-react'
import { GitHubIcon, GitLabIcon } from '../components/ui/BrandIcons'
import { Container } from '../components/layout/Container'
import { Reveal } from '../components/ui/Reveal'
import { Stagger, StaggerItem } from '../motion'
import { getProjectBySlug } from '../data/projects'
import { getEnhancedRelatedProjects, getSkillsForProject, getUnmappedProjectTech } from '../lib/skillProjectMap'
import { ProjectArchitectureDiagram } from '../components/projects/ProjectArchitectureDiagram'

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
          <Link to="/#projects" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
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
    <section className="py-14 md:py-20 bg-surface" aria-label={project.title} data-testid="project-detail-page">
      <Container>
        <Link to="/#projects" className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
          <ArrowLeft size={16} aria-hidden="true" /> Back to projects
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Reveal variant="fadeSlideUp">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-accent-600 ring-1 ring-violet-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />
                  {project.category}
                </span>
                {project.groups.map((g) => (
                  <span key={g} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${g === 'Open Source Contribution' ? 'bg-slate-100 text-slate-700 ring-slate-200' : 'bg-blue-50 text-brand-700 ring-blue-100'}`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                    {g}
                  </span>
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
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                    >
                      <Icon size={16} aria-hidden="true" /> {link.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <Reveal variant="fadeSlideUp" delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-elevated">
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
          <Reveal variant="fadeSlideUp" delay={0.02} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-card-hover transition-all duration-300">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100"><Target size={18} aria-hidden="true" /></span>
                <h2 className="text-lg font-semibold text-ink-900">Problem statement</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-ink-700">{project.problemStatement ?? 'To be verified.'}</p>
            </div>
          </Reveal>
          <Reveal variant="fadeSlideUp" delay={0.06} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-card-hover transition-all duration-300">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-accent-600 ring-1 ring-violet-100"><Layers3 size={18} aria-hidden="true" /></span>
                <h2 className="text-lg font-semibold text-ink-900">Objective</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-ink-700">{project.objective ?? 'To be verified.'}</p>
            </div>
          </Reveal>
          <Reveal variant="fadeSlideUp" delay={0.1} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-card-hover transition-all duration-300">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"><Workflow size={18} aria-hidden="true" /></span>
                <h2 className="text-lg font-semibold text-ink-900">My role</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-ink-700">{project.role}</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal variant="fadeSlideUp" delay={0.05} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-card-hover transition-all duration-300 sm:p-7">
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

          <Reveal variant="fadeSlideUp" delay={0.1} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-card-hover transition-all duration-300 sm:p-7">
              <h2 className="text-xl font-semibold text-ink-900">Technology stack</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-sm text-ink-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="mt-8 text-base font-semibold text-ink-900">Architecture / workflow</h3>
              {project.architecture?.length ? (
                <ol className="mt-4 space-y-3">
                  {project.architecture.map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm leading-7 text-ink-700">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">{i + 1}</span>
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

        <Reveal variant="fadeSlideUp" delay={0.12}>
          <ProjectArchitectureDiagram project={project} />
        </Reveal>

        {/* Associated Skills */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <Reveal variant="fadeSlideUp" delay={0.15}>
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-brand-600" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Associated Skills</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {getSkillsForProject(project.slug).map((skill) => (
                <Link
                  key={skill.id}
                  to={`/?skill=${skill.id}#projects`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 transition-all duration-200 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                  aria-label={`${skill.name} - view related projects`}
                >
                  {skill.name}
                </Link>
              ))}
              {getUnmappedProjectTech(project).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-ink-500"
                  aria-label={`${tech} (not in skill inventory)`}
                >
                  <span className="h-1 w-1 rounded-full bg-slate-400" aria-hidden="true" />
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-ink-600">
              Skills mapped via canonical relationships. Technologies not in the skill inventory are shown in muted style.
            </p>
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
              <figure key={shot.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="bg-slate-100">
                  <img src={shot.src} alt={shot.alt} className="h-64 w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                </div>
                <figcaption className="px-4 py-3 text-xs leading-5 text-ink-600">{shot.caption ?? shot.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Related Projects */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-brand-600" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Related Projects</p>
            </div>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              aria-label="View all projects"
            >
              View All Projects <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {(() => {
            const related = getEnhancedRelatedProjects(project.slug)
            if (related.length === 0) {
              return (
                <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-ink-600">
                  <p className="font-medium text-ink-900">No related projects found.</p>
                  <p className="mt-1">This project does not share canonical skills or documented technologies with other projects in the portfolio.</p>
                  <Link
                    to="/#projects"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                  >
                    View All Projects <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              )
            }
            return (
              <Reveal variant="fadeSlideUp" delay={0.1}>
                <Stagger each={0.08}>
                  <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {related.map((match) => (
                      <StaggerItem key={match.project.slug} variant="default">
                        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden">
                          <Link to={`/projects/${match.project.slug}`} className="block overflow-hidden bg-slate-100" aria-label={`Open ${match.project.title} details`}>
                            <div className="aspect-[16/9] overflow-hidden relative">
                              <img
                                src={match.project.image?.src ?? '/images/projects/loan-default.svg'}
                                alt={match.project.image?.alt ?? match.project.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                            </div>
                          </Link>
                          <div className="flex flex-1 flex-col p-5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-accent-600 ring-1 ring-violet-100">
                                <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />
                                {match.project.category}
                              </span>
                            </div>
                            <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-900 group-hover:text-brand-600 transition-colors">
                              <Link to={`/projects/${match.project.slug}`}>
                                {match.project.title}
                              </Link>
                            </h3>
                            <p className="mt-1 text-xs font-medium text-ink-500">{match.project.groups.includes('Open Source Contribution') ? 'Group / open-source reference' : 'Personal project'}</p>

                            {/* Shared skills/technologies */}
                            <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Shared technologies and skills">
                              {match.sharedTechnologySkillIds.map((skillId) => (
                                <span
                                  key={skillId}
                                  className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand-700"
                                  aria-label={`Shared technology: ${skillId}`}
                                >
                                  <Sparkles size={10} aria-hidden="true" />
                                  {skillId}
                                </span>
                              ))}
                              {match.sharedConceptualSkillIds.map((skillId) => (
                                <span
                                  key={`concept-${skillId}`}
                                  className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[10px] font-medium text-accent-700"
                                  aria-label={`Shared concept: ${skillId}`}
                                >
                                  {skillId}
                                </span>
                              ))}
                              {match.sharedUnmappedTech.map((tech) => (
                                <span
                                  key={`unmapped-${tech}`}
                                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-ink-500"
                                  aria-label={`Shared technology (unmapped): ${tech}`}
                                >
                                  <span className="h-1 w-1 rounded-full bg-slate-400" aria-hidden="true" />
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                              <Link
                                to={`/projects/${match.project.slug}`}
                                className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                              >
                                View details <ArrowUpRight size={14} aria-hidden="true" />
                              </Link>
                              {match.project.links[0] ? (
                                <a
                                  href={match.project.links[0].href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-ink-500 transition-colors hover:text-brand-600 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                                  aria-label={`Open ${match.project.title} on ${match.project.links[0].label}`}
                                >
                                  {match.project.links[0].kind === 'github' ? <GitHubIcon size={14} /> : <GitLabIcon size={14} />}
                                  <span>{match.project.links[0].label}</span>
                                </a>
                              ) : null}
                            </div>
                          </div>
                        </article>
                      </StaggerItem>
                    ))}
                  </div>
                </Stagger>
              </Reveal>
            )
          })()}
        </div>
      </Container>
    </section>
  )
}