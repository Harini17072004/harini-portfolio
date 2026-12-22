import { ArrowUpRight } from 'lucide-react'
import { GitHubIcon, GitLabIcon } from '../ui/BrandIcons'
import { Link } from 'react-router-dom'
import { getSkillByTechLabel } from '../../lib/skillProjectMap'
import { useTilt } from '../../motion/useTilt'
import type { Project } from '../../types/content'

export function ProjectCard({ project }: { project: Project }) {
  const primaryLink = project.links[0]
  const isGitHub = primaryLink?.kind === 'github'
  const tiltRef = useTilt<HTMLElement>({ max: 6, scale: 1.01, glare: true })

  return (
    <article ref={tiltRef} className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover">
      {/* Glare overlay (pointer tilt only; opacity controlled by CSS vars) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
        style={{
          opacity: 'var(--glare-o, 0)',
          background: 'radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.35), rgba(255,255,255,0) 55%)',
          transition: 'opacity 180ms ease',
        }}
      />
      <Link to={`/projects/${project.slug}`} className="block overflow-hidden bg-slate-100" aria-label={`Open ${project.title} details`}>
        <div className="aspect-[16/9] overflow-hidden relative">
          <img
            src={project.image?.src ?? '/images/projects/loan-default.svg'}
            alt={project.image?.alt ?? project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        {/* Category and type badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-accent-600 ring-1 ring-violet-100">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 ring-1 ring-brand-100">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
            {project.groups[0]}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-900 group-hover:text-brand-600 transition-colors">
          <Link to={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-xs font-medium text-ink-500">{project.groups.includes('Open Source Contribution') ? 'Group / open-source reference' : 'Personal project'}</p>
        <p className="mt-2 text-sm leading-6 text-ink-600 line-clamp-2">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.slice(0, 4).map((t) => {
            const skill = getSkillByTechLabel(t)
            if (!skill) {
              // Unmapped technology - render as static span
              return (
                <span key={t} className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-ink-700">
                  <span className="h-1 w-1 rounded-full bg-slate-400" aria-hidden="true" />
                  {t}
                </span>
              )
            }
            // Mapped technology - render as clickable button
            return (
              <button
                key={t}
                type="button"
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-ink-700 transition-all duration-200 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 hover:shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                onClick={() => {
                  const skill = getSkillByTechLabel(t)
                  if (!skill) return
                  window.location.href = `/?skill=${skill.id}#projects`
                }}
                aria-label={`View ${t} related projects`}
                style={{ textDecoration: 'none' }}
              >
                <span className="h-1 w-1 rounded-full bg-brand-500" aria-hidden="true" />
                {t}
              </button>
            )
          })}
          {project.tech.length > 4 ? (
            <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-ink-500">
              +{project.tech.length - 4} more
            </span>
          ) : null}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-600 transition-all duration-200 hover:text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            View details <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          {primaryLink ? (
            <a
              href={primaryLink.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-ink-500 transition-all duration-200 hover:text-brand-600 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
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