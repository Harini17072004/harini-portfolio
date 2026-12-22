import { useMemo, useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { X, Search } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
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
  const reduceMotion = useReducedMotion()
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

  // Live region for filter announcements
  const [announcement, setAnnouncement] = useState<string>('')
  const prevVisibleCount = useRef(visible.length)
  const prevSearch = useRef(search)
  const prevFilters = useRef({ activeSkill, activeCategory, activeType })
  const isInitialMount = useRef(true)

  // Announce filter changes (but not on every search keystroke)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      prevVisibleCount.current = visible.length
      prevSearch.current = search
      prevFilters.current = { activeSkill, activeCategory, activeType }
      return
    }

    const searchChanged = search !== prevSearch.current
    const filtersChanged =
      activeSkill !== prevFilters.current.activeSkill ||
      activeCategory !== prevFilters.current.activeCategory ||
      activeType !== prevFilters.current.activeType

    // Only announce on filter changes (skill, category, type) or when search is submitted (Enter/blur)
    // Not on every keystroke
    if (filtersChanged || (searchChanged && search === '')) {
      let message = ''
      if (visible.length === 0) {
        message = 'No projects match the current filters.'
      } else if (visible.length === 1) {
        message = '1 project matches the current filters.'
      } else {
        message = `${visible.length} projects match the current filters.`
      }
      setAnnouncement(message)
    }

    prevVisibleCount.current = visible.length
    prevSearch.current = search
    prevFilters.current = { activeSkill, activeCategory, activeType }
  }, [visible.length, activeSkill, activeCategory, activeType, search])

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
        <Reveal variant="fadeSlideUp">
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

        <Reveal variant="fadeSlideUp" delay={0.1}>
          <div className="mt-8 space-y-6">
            {/* Search input */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" size={18} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search projects by title, tech, or skill…"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all duration-200"
                aria-label="Search projects"
              />
            </div>

            {/* Skill filter chips */}
            <div className="flex flex-wrap gap-2" aria-label="Filter by skill" role="group">
              <button
                type="button"
                onClick={() => handleSkillSelect(null)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  !activeSkill
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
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
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm ring-2 ring-brand-500/20'
                        : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
                    }`}
                    aria-pressed={isActive}
                  >
                    {skillId} <span className={isActive ? 'text-brand-100' : 'text-ink-600'}>({count})</span>
                  </button>
                )
              })}
            </div>

            {/* Category filter chips */}
            <div className="flex flex-wrap gap-2" aria-label="Filter by category" role="group">
              <button
                type="button"
                onClick={() => handleCategorySelect('')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  !activeCategory
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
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
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm ring-2 ring-brand-500/20'
                        : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
                    }`}
                    aria-pressed={isActive}
                  >
                    {cat} <span className={isActive ? 'text-brand-100' : 'text-ink-600'}>({count})</span>
                  </button>
                )
              })}
            </div>

            {/* Type filter chips */}
            <div className="flex flex-wrap gap-2" aria-label="Filter by project type" role="group">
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
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-sm ring-2 ring-brand-500/20'
                        : 'border border-slate-200 bg-white text-ink-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
                    }`}
                    aria-pressed={isActive}
                  >
                    {f} <span className={isActive ? 'text-brand-100' : 'text-ink-600'}>({count})</span>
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
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-all duration-200 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                  <X size={16} aria-hidden="true" /> Clear filters
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {/* Live region for filter announcements */}
        <div aria-live="polite" aria-atomic="true" className="sr-only" role="status">
          {announcement}
        </div>

        {/* Project grid with animated filtering */}
        <Reveal variant="fadeSlideUp" delay={0.2}>
          <div className="mt-6 flex items-center justify-between gap-3">
            <p className="text-sm text-ink-600" aria-hidden="true">
              Showing <span className="font-semibold text-ink-900">{visible.length}</span> of {projects.length} projects
            </p>
          </div>
          <motion.div layout={!reduceMotion} className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <motion.div
                  key={project.slug}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </Reveal>

        <AnimatePresence>
          {visible.length === 0 && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-ink-600"
            >
              No projects match the current filters.
              {hasActiveFilters && <span className="ml-2"> Try adjusting your filters or <button type="button" onClick={handleClearFilters} className="underline hover:text-brand-700 font-medium">clear all filters</button>.</span>}
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  )
}