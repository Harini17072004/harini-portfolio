import { useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight, RotateCcw, Network, List } from 'lucide-react'
import { skills } from '../../data/skills'
import { projects } from '../../data/projects'
import { getProjectsForSkill, getSkillsForProject } from '../../lib/skillProjectMap'
import type { Skill, SkillId, Project } from '../../types/content'

type ViewMode = 'network' | 'list'
type Selection =
  | { type: 'skill'; id: SkillId }
  | { type: 'project'; slug: string }
  | null

interface Props {
  selectedSkillId?: SkillId | null
  onSelectSkill?: (skillId: SkillId | null) => void
}

const W = 920
const H = 620
const LEFT_X = 170
const RIGHT_X = 750
const TOP = 44
const BOTTOM = H - 24

function skillY(index: number, total: number) {
  const usable = BOTTOM - TOP
  return TOP + (usable * (index + 0.5)) / total
}
function projectY(index: number, total: number) {
  const usable = BOTTOM - TOP
  return TOP + (usable * (index + 0.5)) / total
}

const kindLabel: Record<string, string> = {
  technology: 'Technology',
  concept: 'Concept',
  tool: 'Tool',
  platform: 'Platform',
}

export function SkillProjectNetwork({ selectedSkillId = null, onSelectSkill }: Props) {
  const reduce = useReducedMotion() ?? false
  const [view, setView] = useState<ViewMode>('network')
  const [selection, setSelection] = useState<Selection>(null)

  // URL/parent selection is the default source of truth for skill selection.
  // Local selection (e.g. project click) takes precedence for in-network exploration.
  const effectiveSelection: Selection = selection
    ?? (selectedSkillId ? { type: 'skill', id: selectedSkillId } : null)

  const skillIndex = useMemo(() => new Map(skills.map((s, i) => [s.id, i])), [])
  const projectIndex = useMemo(() => new Map(projects.map((p, i) => [p.slug, i])), [])

  const connections = useMemo(() => {
    const edges: { skillId: SkillId; projectSlug: string }[] = []
    for (const skill of skills) {
      for (const project of getProjectsForSkill(skill.id)) {
        edges.push({ skillId: skill.id, projectSlug: project.slug })
      }
    }
    return edges
  }, [])

  const selectedSkill: Skill | null =
    effectiveSelection?.type === 'skill'
      ? skills.find((s) => s.id === effectiveSelection.id) ?? null
      : null
  const selectedProject: Project | null =
    effectiveSelection?.type === 'project'
      ? projects.find((p) => p.slug === effectiveSelection.slug) ?? null
      : null

  const selectionType = effectiveSelection?.type ?? null
  const selectionId = effectiveSelection?.type === 'skill' ? effectiveSelection.id : null
  const selectionSlug = effectiveSelection?.type === 'project' ? effectiveSelection.slug : null

  const connectedProjectSlugs = useMemo(() => {
    if (selectionType === 'skill' && selectionId) {
      return new Set(getProjectsForSkill(selectionId).map((p) => p.slug))
    }
    if (selectionType === 'project' && selectionSlug) {
      return new Set([selectionSlug])
    }
    return null
  }, [selectionType, selectionId, selectionSlug])

  const connectedSkillIds = useMemo(() => {
    if (selectionType === 'project' && selectionSlug) {
      return new Set(getSkillsForProject(selectionSlug).map((s) => s.id))
    }
    if (selectionType === 'skill' && selectionId) {
      return new Set([selectionId])
    }
    return null
  }, [selectionType, selectionId, selectionSlug])

  function selectSkill(id: SkillId) {
    const next = effectiveSelection?.type === 'skill' && effectiveSelection.id === id ? null : ({ type: 'skill', id } as Selection)
    setSelection(next)
    onSelectSkill?.(next?.type === 'skill' ? next.id : null)
  }
  function selectProject(slug: string) {
    const next = effectiveSelection?.type === 'project' && effectiveSelection.slug === slug ? null : ({ type: 'project', slug } as Selection)
    setSelection(next)
    // Project selection is local to the network; don't force URL skill navigation.
  }
  function reset() {
    setSelection(null)
    onSelectSkill?.(null)
  }

  const activeSkillIds = connectedSkillIds
  const activeProjectSlugs = connectedProjectSlugs
  const skillProjects = selectedSkill ? (getProjectsForSkill(selectedSkill.id) ?? []) : []
  const projectSkills = selectedProject ? (getSkillsForProject(selectedProject.slug) ?? []) : []

  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-card" data-testid="skill-project-network">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Skill–Project Network</p>
          <h3 className="mt-2 text-xl font-semibold text-ink-900">How skills connect to projects</h3>
          <p className="mt-2 max-w-2xl text-sm text-ink-600">
            Select a skill or project to see real, mapped connections. Counts and links come from the canonical portfolio data.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1" role="group" aria-label="Network view mode">
            <button
              type="button"
              onClick={() => setView('network')}
              aria-pressed={view === 'network'}
              className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${view === 'network' ? 'bg-white text-brand-700 shadow-sm border border-slate-200' : 'text-ink-700 hover:text-ink-900'}`}
            >
              <Network size={16} aria-hidden="true" /> Network
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              aria-pressed={view === 'list'}
              className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${view === 'list' ? 'bg-white text-brand-700 shadow-sm border border-slate-200' : 'text-ink-700 hover:text-ink-900'}`}
            >
              <List size={16} aria-hidden="true" /> List
            </button>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-ink-700 transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            aria-label="Reset selection"
          >
            <RotateCcw size={16} aria-hidden="true" /> Reset
          </button>
        </div>
      </div>
      {/* Network view (desktop-friendly SVG). Simplified: on very small screens the list view is easier; toggle remains available. */}
      {view === 'network' && (
        <div className="mt-6">
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/60">
            <div className="min-w-[680px] md:min-w-0">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full h-auto"
                role="img"
                aria-label="Skill to project network graph. Select a skill or project node to highlight connections."
              >
                <defs>
                  <linearGradient id="sp-line" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.5" />
                  </linearGradient>
                </defs>

                <text x={LEFT_X} y={24} textAnchor="middle" className="fill-ink-700 text-[12px] font-semibold">Skills ({skills.length})</text>
                <text x={RIGHT_X} y={24} textAnchor="middle" className="fill-ink-700 text-[12px] font-semibold">Projects ({projects.length})</text>

                {/* Connections */}
                {connections.map((edge) => {
                  const si = skillIndex.get(edge.skillId) ?? 0
                  const pi = projectIndex.get(edge.projectSlug) ?? 0
                  const y1 = skillY(si, skills.length)
                  const y2 = projectY(pi, projects.length)
                  const active = activeSkillIds && activeProjectSlugs
                    ? activeSkillIds.has(edge.skillId) && activeProjectSlugs.has(edge.projectSlug)
                    : false
                  const dimmed = Boolean(effectiveSelection) && !active
                  return (
                    <path
                      key={`${edge.skillId}-${edge.projectSlug}`}
                      d={`M ${LEFT_X + 88} ${y1} C ${LEFT_X + 260} ${y1}, ${RIGHT_X - 260} ${y2}, ${RIGHT_X - 120} ${y2}`}
                      fill="none"
                      stroke={active ? '#4f46e5' : 'url(#sp-line)'}
                      strokeWidth={active ? 2.5 : 1.25}
                      strokeOpacity={dimmed ? 0.08 : active ? 0.95 : 0.35}
                      style={{ transition: reduce ? 'none' : 'stroke-opacity 200ms ease, stroke-width 200ms ease' }}
                    />
                  )
                })}

                {/* Skill nodes */}
                {skills.map((skill, i) => {
                  const y = skillY(i, skills.length)
                  const isSelected = effectiveSelection?.type === 'skill' && effectiveSelection.id === skill.id
                  const isConnected = activeSkillIds?.has(skill.id)
                  const dimmed = Boolean(effectiveSelection) && !isSelected && !isConnected
                  const count = getProjectsForSkill(skill.id).length
                  return (
                    <g
                      key={skill.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${(skill.name.length > 24 ? skill.name.slice(0, 23) + '…' : skill.name)} (${count})`}
                      onClick={() => selectSkill(skill.id)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectSkill(skill.id) } }}
                      style={{ cursor: 'pointer' }}
                    >
                      <title>{`${skill.name} (${count} project${count !== 1 ? 's' : ''})`}</title>
                      <rect
                        x={LEFT_X - 88}
                        y={y - 14}
                        rx={10}
                        width={176}
                        height={28}
                        fill={isSelected ? '#4f46e5' : isConnected ? '#eef2ff' : '#ffffff'}
                        stroke={isSelected ? '#4338ca' : isConnected ? '#818cf8' : '#cbd5e1'}
                        strokeWidth={isSelected ? 2 : 1}
                        opacity={dimmed ? 0.35 : 1}
                        style={{ transition: reduce ? 'none' : 'all 200ms ease' }}
                      />
                      <text
                        x={LEFT_X - 72}
                        y={y + 4}
                        textAnchor="start"
                        className={`text-[11px] ${isSelected ? 'fill-white' : 'fill-ink-800'}`}
                        style={{ fontWeight: isSelected || isConnected ? 600 : 500, opacity: dimmed ? 0.5 : 1 }}
                      >
                        {skill.name.length > 24 ? skill.name.slice(0, 23) + '…' : skill.name}
                      </text>
                      <text
                        x={LEFT_X + 76}
                        y={y + 4}
                        textAnchor="end"
                        className={`text-[10px] ${isSelected ? 'fill-indigo-100' : 'fill-ink-500'}`}
                        style={{ opacity: dimmed ? 0.5 : 1 }}
                      >
                        ({count})
                      </text>
                    </g>
                  )
                })}

                {/* Project nodes */}
                {projects.map((project, i) => {
                  const y = projectY(i, projects.length)
                  const isSelected = effectiveSelection?.type === 'project' && effectiveSelection.slug === project.slug
                  const isConnected = activeProjectSlugs?.has(project.slug)
                  const dimmed = Boolean(effectiveSelection) && !isSelected && !isConnected
                  const count = getSkillsForProject(project.slug).length
                  return (
                    <g
                      key={project.slug}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${(project.title.length > 30 ? project.title.slice(0, 29) + '…' : project.title)} (${count})`}
                      onClick={() => selectProject(project.slug)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectProject(project.slug) } }}
                      style={{ cursor: 'pointer' }}
                    >
                      <title>{`${project.title} (${count} skill${count !== 1 ? 's' : ''})`}</title>
                      <rect
                        x={RIGHT_X - 120}
                        y={y - 18}
                        rx={10}
                        width={240}
                        height={36}
                        fill={isSelected ? '#0891b2' : isConnected ? '#ecfeff' : '#ffffff'}
                        stroke={isSelected ? '#0e7490' : isConnected ? '#22d3ee' : '#cbd5e1'}
                        strokeWidth={isSelected ? 2 : 1}
                        opacity={dimmed ? 0.35 : 1}
                        style={{ transition: reduce ? 'none' : 'all 200ms ease' }}
                      />
                      <text
                        x={RIGHT_X - 104}
                        y={y + 4}
                        textAnchor="start"
                        className={`text-[11px] ${isSelected ? 'fill-white' : 'fill-ink-800'}`}
                        style={{ fontWeight: isSelected || isConnected ? 600 : 500, opacity: dimmed ? 0.5 : 1 }}
                      >
                        {project.title.length > 30 ? project.title.slice(0, 29) + '…' : project.title}
                      </text>
                      <text
                        x={RIGHT_X + 108}
                        y={y + 4}
                        textAnchor="end"
                        className={`text-[10px] ${isSelected ? 'fill-cyan-100' : 'fill-ink-500'}`}
                        style={{ opacity: dimmed ? 0.5 : 1 }}
                      >
                        ({count})
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>
          </div>
          <p className="mt-2 text-xs text-ink-500">Tip: use Tab to focus a node, Enter/Space to select. On small screens, scroll horizontally or switch to List view.</p>
        </div>
      )}
      {/* List view (accessible equivalent) */}
      {view === 'list' && (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <p className="text-sm font-semibold text-ink-900">Skills</p>
            <ul className="mt-3 space-y-2" aria-label="Skills list">
              {skills.map((skill) => {
                const count = getProjectsForSkill(skill.id).length
                const isSelected = effectiveSelection?.type === 'skill' && effectiveSelection.id === skill.id
                const isConnected = activeSkillIds?.has(skill.id)
                return (
                  <li key={skill.id}>
                    <button
                      type="button"
                      onClick={() => selectSkill(skill.id)}
                      aria-pressed={isSelected}
                      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${isSelected ? 'border-brand-300 bg-brand-600 text-white' : isConnected ? 'border-brand-200 bg-brand-50 text-ink-900' : 'border-slate-200 bg-white text-ink-800 hover:border-brand-200 hover:bg-brand-50/40'}`}
                    >
                      <span className="font-medium">{skill.name}</span>
                      <span className={`text-xs ${isSelected ? 'text-brand-100' : 'text-ink-500'}`}>{count} project{count !== 1 ? 's' : ''}{count === 0 ? ' (no mapped projects)' : ''}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            <p className="text-sm font-semibold text-ink-900">Projects</p>
            <ul className="mt-3 space-y-2" aria-label="Projects list">
              {projects.map((project) => {
                const count = getSkillsForProject(project.slug).length
                const isSelected = effectiveSelection?.type === 'project' && effectiveSelection.slug === project.slug
                const isConnected = activeProjectSlugs?.has(project.slug)
                return (
                  <li key={project.slug}>
                    <button
                      type="button"
                      onClick={() => selectProject(project.slug)}
                      aria-pressed={isSelected}
                      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${isSelected ? 'border-cyan-300 bg-cyan-700 text-white' : isConnected ? 'border-cyan-200 bg-cyan-50 text-ink-900' : 'border-slate-200 bg-white text-ink-800 hover:border-cyan-200 hover:bg-cyan-50/40'}`}
                    >
                      <span className="font-medium">{project.title}</span>
                      <span className={`text-xs ${isSelected ? 'text-cyan-100' : 'text-ink-500'}`}>{count} skill{count !== 1 ? 's' : ''}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
      {/* Details panel */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4" aria-live="polite">
        {!effectiveSelection && (
          <p className="text-sm text-ink-600">
            <span className="font-medium text-ink-900">No selection.</span> Choose a skill or project to see connected relationships. Skills with no mapped projects are shown honestly as 0.
          </p>
        )}

        {selectedSkill && (
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Selected skill</p>
                <h4 className="mt-1 text-lg font-semibold text-ink-900">{selectedSkill.name}</h4>
                <p className="mt-1 text-sm text-ink-600">
                  {kindLabel[selectedSkill.kind] ?? selectedSkill.kind} · {(skillProjects??[]).length} connected project{(skillProjects??[]).length !== 1 ? 's' : ''}
                </p>
              </div>
              <a
                href={`/?skill=${selectedSkill.id}#projects`}
                className="inline-flex items-center gap-2 rounded-lg border border-brand-200 bg-brand-50 px-3 py-2 text-sm font-medium text-brand-700 transition hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                View All Related Projects
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            {(skillProjects??[]).length === 0 ? (
              <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
                No mapped projects yet. This skill is in the portfolio inventory, but there is no canonical project relationship to show.
              </p>
            ) : (
              <div className="mt-4">
                <p className="text-sm font-medium text-ink-800">Connected projects</p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {(skillProjects??[]).map((p) => (
                    <li key={p.slug}>
                      <button
                        type="button"
                        onClick={() => selectProject(p.slug)}
                        className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-sm text-ink-800 transition hover:border-cyan-200 hover:bg-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                      >
                        <span className="font-medium">{p.name}</span>
                        <span className="text-xs text-ink-500">Details</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {selectedProject && (
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700">Selected project</p>
                <h4 className="mt-1 text-lg font-semibold text-ink-900">{selectedProject.name}</h4>
                <p className="mt-1 text-sm text-ink-600">{selectedProject.problemStatement}</p>
              </div>
              <a
                href={`/projects/${selectedProject.slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-2 text-sm font-medium text-cyan-800 transition hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                View project
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4">
              <p className="text-sm font-medium text-ink-800">Associated skills ({(projectSkills??[]).length})</p>
              {(projectSkills??[]).length === 0 ? (
                <p className="mt-2 text-sm text-ink-600">No mapped canonical skills.</p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {(projectSkills??[]).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => selectSkill(s.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                    >
                      {s.name}
                      <span className="text-[10px] text-ink-500">({getProjectsForSkill(s.id).length})</span>
                    </button>
                  ))}
                </div>
              )}
              <p className="mt-3 text-xs text-ink-500">
                Relationships shown here are canonical mapped relationships (technology/conceptual evidence). Hosting is not shown as a technical project relationship.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
