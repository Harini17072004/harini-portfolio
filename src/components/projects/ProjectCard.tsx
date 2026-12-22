import { ArrowUpRight } from 'lucide-react'
import { GitHubIcon, GitLabIcon } from '../ui/BrandIcons'
import { Link } from 'react-router-dom'
import { getSkillByTechLabel } from '../../lib/skillProjectMap'
import type { Project } from '../../types/content'

export function ProjectCard({ project }: { project: Project }) {
  const primaryLink = project.links[0]
  const isGitHub = primaryLink?.kind === 'github'

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60">
      <Link to={`/projects/${project.slug}`} className="block overflow-hidden bg-slate-100" aria-label={`Open ${project.title} details`}>
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={project.image?.src ?? '/images/projects/loan-default.svg'}
            alt={project.image?.alt ?? project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-accent-600 ring-1 ring-violet-100">
              {project.category}
            </span>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-blue-100">
              {project.groups[0]}
            </span>
          </div>

        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-900">
          <Link to={`/projects/${project.slug}`} className="hover:text-brand-700">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-xs font-medium text-ink-500">{project.groups.includes('Open Source Contribution') ? 'Group / open-source reference' : 'Personal project'}</p>
        <p className="mt-2 text-sm leading-6 text-ink-600">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.slice(0, 4).map((t) => {
            const skill = getSkillByTechLabel(t)
            if (!skill) {
              // Unmapped technology - render as static span
              return (
                <span key={t} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-ink-700">
                  {t}
                </span>
              )
            }
            // Mapped technology - render as clickable button
            return (
              <button
                key={t}
                type="button"
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-ink-700 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 cursor-pointer"
                onClick={() => {
                  // Navigate to skills page with this skill
                  const skill = getSkillByTechLabel(t)
                  if (!skill) return
                  window.location.href = `/skills?skill=${skill.id}#skills`
                }}
                aria-label={`View ${skill?.name} related projects`}
                style={{ textDecoration: 'none' }}
              >
                {t}
              </button>
            )
          })}
          {project.tech.length > 4 ? (
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-ink-500">
              +{project.tech.length - 4} more
            </span>
          ) : null}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-600 transition hover:text-brand-700"
          >
            View details <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          {primaryLink ? (
            <a
              href={primaryLink.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-ink-500 transition hover:text-ink-900"
              aria-label={`Open ${project.title} on ${primaryLink.label}`}
            >
              {isGitHub ? <GitHubIcon size={16} /> : <GitLabIcon size={16} />}
              <span>{primaryLink.label}</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
