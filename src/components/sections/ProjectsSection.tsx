import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { X, Search } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { ProjectCard } from '../projects/ProjectCard'
import { projects } from '../../data/projects'
import type { ProjectGroup, SkillId } from '../../types/content'
import {
  filterProjectsBySearch,
  filterProjectsBySkill,
  filterProjectsByCategory,
  getFilteredProjects,
  isValidSkillId,
  allSkillIds,
} from '../../lib/projectFilters'

const typeFilters: Array<'All' | ProjectGroup> = [
  'All',
  'Personal Project',
  'Full Stack Project',
  'Machine Learning Project',
  'Open Source Contribution',
  'Internship Project',
  'Hackathon Project',
]

const projectCategories = ['Full-Stack', 'AI/ML', 'Android', 'Backend', 'Open Source'] as const

export function ProjectsSection() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [activeType, setActiveType] = useState<'All' | ProjectGroup>('All')
  const [activeCategory, setActiveCategory] = useState<string>('')

  // Read skill from URL on mount
  const urlSkill = searchParams.get('skill')
  const initialSkill = urlSkill && isValidSkillId(urlSkill) ? (urlSkill as SkillId) : null

  const [activeSkill, setActiveSkill] = useState<SkillId | null>(initialSkill)

  // Sync URL skill param to state (for navigation from SkillsSection) - sync during render
  const urlSkillParam = searchParams.get('skill')
  if (urlSkillParam && isValidSkillId(urlSkillParam) && activeSkill !== urlSkillParam) {
    setActiveSkill(urlSkillParam as SkillId)
  }

  const visible = useMemo(() => {
    return getFilteredProjects(projects, activeSkill, activeCategory, search).filter((p) => {
      if (activeType === 'All') return true
      return p.groups.includes(activeType)
    })
  }, [activeSkill, activeCategory, search, activeType])

  const hasActiveFilters = activeSkill || activeCategory || activeType !== 'All' || search

  const handleClearFilters = () => {
    setActiveSkill(null)
    setActiveCategory('')
    setActiveType('All')
    setSearch('')
    setSearchParams({}, { replace: true })
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }

  const handleSkillSelect = (skillId: SkillId | null) => {
    setActiveSkill(skillId)
    const params = new URLSearchParams(searchParams)
    if (skillId) {
      params.set('skill', skillId)
    } else {
      params.delete('skill')
    }
    setSearchParams(params, { replace: true })
  }

  const handleCategorySelect = (category: string) => {
    if (activeCategory === category) {
      setActiveCategory('')
    } else {
      setActiveCategory(category)
    }
  }

  const handleTypeSelect = (type: 'All' | ProjectGroup) => {
    setActiveType(type)
  }

  return (
    <section id="projects" className="bg-surface-alt py-20 md:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Projects"
              title="Projects & work"
              description="Personal, ML/full-stack, and open-source ecosystem projects. Details are based on public repositories and marked clearly when verification is needed."
            />
            <p className="text-sm text-ink-500 lg:max-w-xs lg:text-right">
              {visible.length} shown • {projects.length} total
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-8 space-y-6">
            {/* Search input */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" size={18} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search projects by title, tech, or skill…"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                aria-label="Search projects"
              />
            </div>

            {/* Skill filter chips */}
            <div className="flex flex-wrap gap-2" aria-label="Filter by skill">
              <button
                type="button"
                onClick={() => handleSkillSelect(null)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  !activeSkill
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700'
                }`}
                aria-pressed={!activeSkill}
              >
                All skills
              </button>
              {allSkillIds.map((skillId) => {
                const count = getFilteredProjects(projects, skillId as SkillId, '', '').length
                const isActive = activeSkill === skillId
                return (
                  <button
                    key={skillId}
                    type="button"
                    onClick={() => handleSkillSelect(skillId as SkillId)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700'
                    }`}
                    aria-pressed={isActive}
                  >
                    {skillId} <span className={isActive ? 'text-blue-100' : 'text-ink-400'}>({count})</span>
                  </button>
                )
              })}
            </div>

            {/* Category filter chips */}
            <div className="flex flex-wrap gap-2" aria-label="Filter by category">
              <button
                type="button"
                onClick={() => handleCategorySelect('')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  !activeCategory
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700'
                }`}
                aria-pressed={!activeCategory}
              >
                All categories
              </button>
              {projectCategories.map((cat) => {
                const count = filterProjectsByCategory(projects, cat).length
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategorySelect(cat)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700'
                    }`}
                    aria-pressed={isActive}
                  >
                    {cat} <span className={isActive ? 'text-blue-100' : 'text-ink-400'}>({count})</span>
                  </button>
                )
              })}
            </div>

            {/* Type filter chips (existing) */}
            <div className="flex flex-wrap gap-2" aria-label="Filter by project type">
              {typeFilters.map((f) => {
                let filteredForCount = projects
                if (activeSkill) filteredForCount = filterProjectsBySkill(filteredForCount, activeSkill)
                if (activeCategory) filteredForCount = filterProjectsByCategory(filteredForCount, activeCategory)
                if (search) filteredForCount = filterProjectsBySearch(filteredForCount, search)
                const count = f === 'All' ? filteredForCount.length : filteredForCount.filter((p) => p.groups.includes(f)).length
                const isActive = activeType === f
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => handleTypeSelect(f)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-200 hover:text-brand-700'
                    }`}
                    aria-pressed={isActive}
                  >
                    {f} <span className={isActive ? 'text-blue-100' : 'text-ink-400'}>({count})</span>
                  </button>
                )
              })}
            </div>

            {/* Clear filters button */}
            {hasActiveFilters && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  <X size={16} aria-hidden="true" /> Clear filters
                </button>
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.04} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-ink-600">
            No projects match the current filters.
            {hasActiveFilters && <span className="ml-2"> Try adjusting your filters or <button type="button" onClick={handleClearFilters} className="underline hover:text-brand-700">clear all filters</button>.</span>}
          </div>
        )}
      </Container>
    </section>
  )
}