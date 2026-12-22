import { skills } from '../data/skills.ts'
import { getSkillIdsForProject, getProjectsForSkill, getProjectCountForSkill } from './skillProjectMap.ts'
import type { Project } from '../types/content.ts'

// Case-insensitive search across project title, description and tech labels
export function normalizeSearchTerm(term: string): string {
  return term.trim().toLowerCase().replace(/\s+/g, ' ')
}

// Check if a project matches a search term across title, description, tech labels and skill names
export function projectMatchesSearch(project: Project, search: string): boolean {
  const lower = search.toLowerCase()
  const titleMatch = project.title.toLowerCase().includes(lower)
  const descMatch = project.description.toLowerCase().includes(lower)
  const techMatch = project.tech.some(t => t.toLowerCase().includes(lower))
  const skillNames = skills
    .filter(s => getSkillIdsForProject(project.slug).includes(s.id))
    .map(s => s.name.toLowerCase())
  const skillMatch = skillNames.some(s => s.includes(lower))
  return titleMatch || descMatch || techMatch || skillMatch
}

// Filter projects by case-insensitive search
export function filterProjectsBySearch(
  projectsList: Project[],
  search: string,
): Project[] {
  if (!search) return projectsList
  const term = normalizeSearchTerm(search)
  return projectsList.filter(p => projectMatchesSearch(p, term))
}

// Filter projects by skill (using canonical relationships)
export function filterProjectsBySkill(
  projectsList: Project[],
  skillId: string,
): Project[] {
  return getProjectsForSkill(skillId).filter(p => projectsList.includes(p))
}

// Filter projects by category
export function filterProjectsByCategory(
  projectsList: Project[],
  category: string,
): Project[] {
  const validCategories = ['Full-Stack', 'AI/ML', 'Android', 'Backend', 'Open Source']
  if (!validCategories.includes(category)) return projectsList
  return projectsList.filter(p => p.category === category)
}

// Filter projects by project type/group
export function filterProjectsByType(
  projectsList: Project[],
  type: 'All' | 'Personal Project' | 'Full Stack Project' | 'Machine Learning Project' | 'Open Source Contribution' | 'Internship Project' | 'Hackathon Project',
): Project[] {
  if (type === 'All') return projectsList
  return projectsList.filter(p => p.groups.includes(type as any))
}

// Combined AND filter: skill AND category
export function filterProjectsCombined(
  projectsList: Project[],
  skillId: string | null,
  category: string,
): Project[] {
  let result = filterProjectsByCategory(projectsList, category)
  if (skillId) {
    result = filterProjectsBySkill(result, skillId)
  }
  return result
}

// Get the count of projects matching skill (default tech/conceptual, excluding hosting)
export function getSkillProjectCount(skillId: string): number {
  return getProjectCountForSkill(skillId)
}

// Get count of projects matching search term
export function getSearchProjectCount(
  projectsList: Project[],
  search: string,
): number {
  return filterProjectsBySearch(projectsList, search).length
}

// Get count of projects matching combined filters
export function getCombinedFilterCount(
  projectsList: Project[],
  skillId: string | null,
  category: string,
): number {
  return filterProjectsCombined(projectsList, skillId, category).length
}

// Get filtered projects with pagination/sorting preserved
export function getFilteredProjects(
  projectsList: Project[],
  skillId: string | null,
  category: string,
  search: string,
): Project[] {
  // Start with combined filter (skill + category)
  let result = filterProjectsCombined(projectsList, skillId, category)
  // Then apply search
  return filterProjectsBySearch(result, search)
}

// Export all skill IDs for validation
export const allSkillIds: string[] = skills.map(s => s.id)

// Validate that a skill ID exists in the skills list
export function isValidSkillId(skillId: string): boolean {
  return skills.some(s => s.id === skillId)
}

// Validate that a category is valid
export function isValidCategory(category: string): boolean {
  const validCategories = ['Full-Stack', 'AI/ML', 'Android', 'Backend', 'Open Source']
  return validCategories.includes(category)
}
