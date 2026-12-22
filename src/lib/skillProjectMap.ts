import { projects } from '../data/projects.ts'
import { skills } from '../data/skills.ts'
import type { Project, Skill, SkillId } from '../types/content.ts'

export type RelationshipKind = 'technology' | 'conceptual' | 'hosting'
export type RelationshipEvidence = 'portfolio' | 'source-verified'

export type SkillProjectRelation = {
  skillId: SkillId
  projectSlug: string
  kind: RelationshipKind
  evidence: RelationshipEvidence
  note: string
}

const skillById = new Map<SkillId, Skill>(skills.map((skill) => [skill.id, skill]))

const normalizeCache = new Map<string, string>()

export function normalizeSkillToken(value: string): string {
  const cached = normalizeCache.get(value)
  if (cached !== undefined) return cached
  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  normalizeCache.set(value, normalized)
  return normalized
}

const aliasToSkillId = new Map<string, SkillId>()
for (const skill of skills) {
  const aliasValues = [skill.name, skill.id, ...(skill.aliases ?? [])]
  for (const alias of aliasValues) {
    const key = normalizeSkillToken(alias)
    const existing = aliasToSkillId.get(key)
    if (existing && existing !== skill.id) {
      throw new Error(`Duplicate skill alias "${alias}" maps to both "${existing}" and "${skill.id}"`)
    }
    aliasToSkillId.set(key, skill.id)
  }
}

export function getSkillById(id: string): Skill | undefined {
  return skillById.get(id as SkillId)
}

export function getSkillByTechLabel(label: string): Skill | undefined {
  const id = aliasToSkillId.get(normalizeSkillToken(label))
  return id ? skillById.get(id) : undefined
}

const projectBySlug = new Map(projects.map((project) => [project.slug, project]))

/**
 * Canonical skill-project relationships (single source of truth).
 * Reverse mappings are derived from this list; do not add a second mapping table.
 *
 * Notes:
 * - "portfolio" evidence means the relationship is documented in portfolio source data.
 * - "source-verified" means a public repository manifest/source was inspected read-only.
 * - Hosting relationships (GitHub) are intentionally separated from technology usage.
 */
export const skillProjectRelations: readonly SkillProjectRelation[] = [
  // Python (technology)
  {
    skillId: 'python',
    projectSlug: 'loan-default-prediction',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'requirements.txt includes Python ML/API stack (pandas, numpy, scikit-learn, fastapi); portfolio tech lists Python.',
  },
  {
    skillId: 'python',
    projectSlug: 'vachik-voicelab',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'requirements.txt includes fastapi/uvicorn/pydantic/numpy/onnxruntime; portfolio tech lists Python.',
  },
  {
    skillId: 'python',
    projectSlug: 'smart-tv-movie-explorer',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'backend/requirements.txt includes fastapi, uvicorn, httpx, sqlalchemy, python-dotenv (Python backend). Mapped by verified source evidence, not by FastAPI name alone.',
  },
  {
    skillId: 'python',
    projectSlug: 'corpus-intelligence',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists Python; public README was not accessible for deeper verification during this phase.',
  },
  {
    skillId: 'python',
    projectSlug: 'driver-drowsiness-monitoring',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech/repo description indicate Python implementation (DrowsinessDetector.py); external manifest not verified in this phase.',
  },
  {
    skillId: 'python',
    projectSlug: 'vaani-android-smart-speaker',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech/architecture lists Python FastAPI backend; external repo files not fully verified in this phase.',
  },
  {
    skillId: 'python',
    projectSlug: 'ehrs-fastapi',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists Python/FastAPI backend; external repo manifest not verified in this phase.',
  },

  // React (technology)
  {
    skillId: 'react',
    projectSlug: 'loan-default-prediction',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'frontend/package.json includes react/react-dom and Vite React setup; portfolio tech lists React.',
  },
  {
    skillId: 'react',
    projectSlug: 'smart-tv-movie-explorer',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'frontend/package.json includes react/react-dom; portfolio tech lists React.',
  },
  {
    skillId: 'react',
    projectSlug: 'vaani-android-smart-speaker',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech/architecture lists React desktop console direction; group/personal contribution scope not claimed.',
  },
  {
    skillId: 'react',
    projectSlug: 'corpus-client-app',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists React for Swecha Corpus group project; no personal implementation claim.',
  },
  {
    skillId: 'react',
    projectSlug: 'ehrs-frontend-vite',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists React for eHRS frontend group project; no personal implementation claim.',
  },

  // FastAPI (technology)
  {
    skillId: 'fastapi',
    projectSlug: 'loan-default-prediction',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'requirements.txt includes fastapi/starlette/uvicorn; portfolio tech/architecture lists FastAPI.',
  },
  {
    skillId: 'fastapi',
    projectSlug: 'vachik-voicelab',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'requirements.txt includes fastapi and uvicorn; portfolio tech/architecture lists FastAPI.',
  },
  {
    skillId: 'fastapi',
    projectSlug: 'smart-tv-movie-explorer',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'backend/requirements.txt includes fastapi and uvicorn; portfolio tech/architecture lists FastAPI.',
  },
  {
    skillId: 'fastapi',
    projectSlug: 'vaani-android-smart-speaker',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech/architecture lists FastAPI backend; external repo files not fully verified in this phase.',
  },
  {
    skillId: 'fastapi',
    projectSlug: 'ehrs-fastapi',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists FastAPI for group backend project; no personal implementation claim.',
  },

  // REST APIs (technology) - normalized from REST API / REST APIs labels.
  {
    skillId: 'rest-apis',
    projectSlug: 'corpus-client-app',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists "REST API" (singular) and description states connection to Corpus server API; normalized to REST APIs skill.',
  },
  {
    skillId: 'rest-apis',
    projectSlug: 'ehrs-fastapi',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists "REST API" and architecture describes FastAPI API routes; normalized to REST APIs skill.',
  },

  // NumPy (technology)
  {
    skillId: 'numpy',
    projectSlug: 'loan-default-prediction',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'requirements.txt includes numpy; portfolio tech lists NumPy.',
  },
  {
    skillId: 'numpy',
    projectSlug: 'vachik-voicelab',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'requirements.txt includes numpy; portfolio tech lists NumPy.',
  },

  // Pandas (technology)
  {
    skillId: 'pandas',
    projectSlug: 'loan-default-prediction',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'requirements.txt includes pandas; portfolio tech lists Pandas.',
  },

  // Matplotlib (technology) - source-verified in Loan Default Prediction.
  {
    skillId: 'matplotlib',
    projectSlug: 'loan-default-prediction',
    kind: 'technology',
    evidence: 'source-verified',
    note: 'requirements.txt includes matplotlib (and seaborn). Portfolio project tech does not list matplotlib, but dependency is source-verified; kept as evidence-based mapping without changing project display tags.',
  },

  // HTML/CSS (technology)
  {
    skillId: 'html',
    projectSlug: 'vachik-voicelab',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists HTML; frontend files not fully inspected in this phase.',
  },
  {
    skillId: 'css',
    projectSlug: 'vachik-voicelab',
    kind: 'technology',
    evidence: 'portfolio',
    note: 'Portfolio tech lists CSS; frontend files not fully inspected in this phase.',
  },

  // Machine Learning fundamentals (conceptual, evidence-supported only).
  {
    skillId: 'machine-learning-fundamentals',
    projectSlug: 'loan-default-prediction',
    kind: 'conceptual',
    evidence: 'source-verified',
    note: 'Repository includes scikit-learn model training/prediction pipeline (requirements and project description). Conceptual skill mapped to documented ML work.',
  },
  {
    skillId: 'machine-learning-fundamentals',
    projectSlug: 'driver-drowsiness-monitoring',
    kind: 'conceptual',
    evidence: 'portfolio',
    note: 'Portfolio title/description explicitly describe a machine-learning based drowsiness monitoring system.',
  },
  {
    skillId: 'machine-learning-fundamentals',
    projectSlug: 'corpus-intelligence',
    kind: 'conceptual',
    evidence: 'portfolio',
    note: 'Portfolio categorizes project as AI/ML and Machine Learning Project; public documentation is sparse, so evidence is limited.',
  },

  // GitHub hosting relationships (separate from technology usage).
  {
    skillId: 'github',
    projectSlug: 'loan-default-prediction',
    kind: 'hosting',
    evidence: 'portfolio',
    note: 'Project links to a GitHub repository; hosting/platform evidence only.',
  },
  {
    skillId: 'github',
    projectSlug: 'corpus-intelligence',
    kind: 'hosting',
    evidence: 'portfolio',
    note: 'Project links to a GitHub repository; hosting/platform evidence only.',
  },
  {
    skillId: 'github',
    projectSlug: 'driver-drowsiness-monitoring',
    kind: 'hosting',
    evidence: 'portfolio',
    note: 'Project links to a GitHub repository; hosting/platform evidence only.',
  },
]

function assertValidRelations(relations: readonly SkillProjectRelation[]): void {
  const seen = new Set<string>()
  for (const relation of relations) {
    if (!skillById.has(relation.skillId)) {
      throw new Error(`Unknown skill ID in relation: ${relation.skillId}`)
    }
    if (!projectBySlug.has(relation.projectSlug)) {
      throw new Error(`Unknown project slug in relation: ${relation.projectSlug}`)
    }
    const key = `${relation.skillId}::${relation.projectSlug}::${relation.kind}`
    if (seen.has(key)) {
      throw new Error(`Duplicate skill-project relation: ${key}`)
    }
    seen.add(key)
  }
}

assertValidRelations(skillProjectRelations)

export type RelationQueryOptions = {
  kinds?: readonly RelationshipKind[]
  includeHosting?: boolean
}

function matchesRelationKind(
  relation: SkillProjectRelation,
  options: RelationQueryOptions = {},
): boolean {
  if (options.kinds) return options.kinds.includes(relation.kind)
  if (options.includeHosting) return true
  return relation.kind !== 'hosting'
}

function uniqueSkillIds(ids: readonly SkillId[]): SkillId[] {
  return [...new Set(ids)]
}

function sortProjectsByPortfolioOrder(items: readonly Project[]): Project[] {
  const order = new Map(projects.map((project, index) => [project.slug, index]))
  return [...items].sort((a, b) => (order.get(a.slug) ?? 999) - (order.get(b.slug) ?? 999))
}

export function getRelationsForProject(
  projectSlug: string,
  options: RelationQueryOptions = {},
): SkillProjectRelation[] {
  return skillProjectRelations.filter(
    (relation) => relation.projectSlug === projectSlug && matchesRelationKind(relation, options),
  )
}

export function getRelationsForSkill(
  skillId: SkillId,
  options: RelationQueryOptions = {},
): SkillProjectRelation[] {
  if (!skillById.has(skillId)) return []
  return skillProjectRelations.filter(
    (relation) => relation.skillId === skillId && matchesRelationKind(relation, options),
  )
}

export function getSkillIdsForProject(
  projectSlug: string,
  options: RelationQueryOptions = {},
): SkillId[] {
  return uniqueSkillIds(getRelationsForProject(projectSlug, options).map((relation) => relation.skillId))
}

export function getProjectsForSkill(
  skillId: SkillId,
  options: RelationQueryOptions = {},
): Project[] {
  const slugs = new Set(getRelationsForSkill(skillId, options).map((relation) => relation.projectSlug))
  return sortProjectsByPortfolioOrder(projects.filter((project) => slugs.has(project.slug)))
}

export function getProjectCountForSkill(skillId: SkillId, options: RelationQueryOptions = {}): number {
  return getProjectsForSkill(skillId, options).length
}

export type RelatedProjectMatch = {
  project: Project
  score: number
  sharedSkillIds: SkillId[]
  sharedTechnologySkillIds: SkillId[]
  sharedConceptualSkillIds: SkillId[]
}

export function getRelatedProjects(
  projectSlug: string,
  options: RelationQueryOptions & { limit?: number } = {},
): RelatedProjectMatch[] {
  const limit = options.limit ?? 3
  const currentRelations = getRelationsForProject(projectSlug, options)
  const currentSkillIds = new Set(currentRelations.map((relation) => relation.skillId))
  if (currentSkillIds.size === 0) return []

  const scored = projects
    .filter((project) => project.slug !== projectSlug)
    .map((project) => {
      const sharedRelations = getRelationsForProject(project.slug, options).filter((relation) =>
        currentSkillIds.has(relation.skillId),
      )
      const sharedSkillIds = uniqueSkillIds(sharedRelations.map((relation) => relation.skillId))
      const sharedTechnologySkillIds = uniqueSkillIds(
        sharedRelations.filter((relation) => relation.kind === 'technology').map((relation) => relation.skillId),
      )
      const sharedConceptualSkillIds = uniqueSkillIds(
        sharedRelations.filter((relation) => relation.kind === 'conceptual').map((relation) => relation.skillId),
      )
      // Technical overlap ranks above conceptual overlap; hosting is excluded by default.
      const score = sharedTechnologySkillIds.length * 10 + sharedConceptualSkillIds.length * 3
      return {
        project,
        score,
        sharedSkillIds,
        sharedTechnologySkillIds,
        sharedConceptualSkillIds,
      }
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      if (b.sharedTechnologySkillIds.length !== a.sharedTechnologySkillIds.length) {
        return b.sharedTechnologySkillIds.length - a.sharedTechnologySkillIds.length
      }
      if (b.sharedSkillIds.length !== a.sharedSkillIds.length) {
        return b.sharedSkillIds.length - a.sharedSkillIds.length
      }
      return a.project.title.localeCompare(b.project.title)
    })

  return scored.slice(0, Math.max(0, limit))
}

export function getSkillsForProject(
  projectSlug: string,
  options: RelationQueryOptions = {},
): Skill[] {
  return getSkillIdsForProject(projectSlug, options)
    .map((id) => skillById.get(id))
    .filter((skill): skill is Skill => Boolean(skill))
}

export function getUnmappedProjectTech(project: Project): string[] {
  return project.tech.filter((tech) => !getSkillByTechLabel(tech))
}

export function getPortfolioSkillIds(): SkillId[] {
  return skills.map((skill) => skill.id)
}

/**
 * Normalize a technology label for comparison (case-insensitive, trimmed).
 * Used for comparing unmapped technologies across projects.
 */
function normalizeTechLabel(label: string): string {
  return label.trim().toLowerCase().replace(/\s+/g, ' ')
}

/**
 * Enhanced related projects recommendation that combines:
 * 1. Canonical skill relationships (technology + conceptual, excluding hosting)
 * 2. Unmapped technology overlap (e.g., Kotlin/Jetpack Compose between DroidLite and Vaani)
 *
 * Scoring:
 * - Shared canonical technology skills: 10 points each
 * - Shared canonical conceptual skills: 3 points each
 * - Shared unmapped technologies: 5 points each (secondary signal)
 *
 * Hosting relationships (GitHub) are never counted.
 * Current project is always excluded.
 * Results are deterministic and capped at 3.
 */
export type EnhancedRelatedProjectMatch = {
  project: Project
  score: number
  sharedTechnologySkillIds: SkillId[]
  sharedConceptualSkillIds: SkillId[]
  sharedUnmappedTech: string[]
}

export function getEnhancedRelatedProjects(
  projectSlug: string,
  options: RelationQueryOptions & { limit?: number } = {},
): EnhancedRelatedProjectMatch[] {
  const limit = options.limit ?? 3
  const currentProject = projectBySlug.get(projectSlug)
  if (!currentProject) return []

  // Get canonical skill relationships for current project (excluding hosting by default)
  const currentRelations = getRelationsForProject(projectSlug, options)
  const currentSkillIds = new Set(currentRelations.map((relation) => relation.skillId))

  // Get unmapped technologies for current project
  const currentUnmappedTech = new Set(
    getUnmappedProjectTech(currentProject).map(normalizeTechLabel),
  )

  // If no canonical skills AND no unmapped tech, return empty
  if (currentSkillIds.size === 0 && currentUnmappedTech.size === 0) return []

  const scored = projects
    .filter((project) => project.slug !== projectSlug)
    .map((project) => {
      // Canonical skill overlap
      const sharedRelations = getRelationsForProject(project.slug, options).filter((relation) =>
        currentSkillIds.has(relation.skillId),
      )
      const sharedTechnologySkillIds = uniqueSkillIds(
        sharedRelations.filter((relation) => relation.kind === 'technology').map((relation) => relation.skillId),
      )
      const sharedConceptualSkillIds = uniqueSkillIds(
        sharedRelations.filter((relation) => relation.kind === 'conceptual').map((relation) => relation.skillId),
      )

      // Unmapped technology overlap
      const projectUnmappedTech = new Set(
        getUnmappedProjectTech(project).map(normalizeTechLabel),
      )
      const sharedUnmappedTech = [...currentUnmappedTech].filter((t) => projectUnmappedTech.has(t))

      // Scoring: technology skills (10) > conceptual skills (3) > unmapped tech (5)
      const techScore = sharedTechnologySkillIds.length * 10
      const conceptualScore = sharedConceptualSkillIds.length * 3
      const unmappedScore = sharedUnmappedTech.length * 5
      const score = techScore + conceptualScore + unmappedScore

      return {
        project,
        score,
        sharedTechnologySkillIds,
        sharedConceptualSkillIds,
        sharedUnmappedTech,
      }
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      // Tie-breaker: more shared technology skills
      if (b.sharedTechnologySkillIds.length !== a.sharedTechnologySkillIds.length) {
        return b.sharedTechnologySkillIds.length - a.sharedTechnologySkillIds.length
      }
      // Tie-breaker: more total shared canonical skills
      const aTotalCanonical = a.sharedTechnologySkillIds.length + a.sharedConceptualSkillIds.length
      const bTotalCanonical = b.sharedTechnologySkillIds.length + b.sharedConceptualSkillIds.length
      if (bTotalCanonical !== aTotalCanonical) return bTotalCanonical - aTotalCanonical
      // Tie-breaker: more shared unmapped tech
      if (b.sharedUnmappedTech.length !== a.sharedUnmappedTech.length) {
        return b.sharedUnmappedTech.length - a.sharedUnmappedTech.length
      }
      // Final tie-breaker: alphabetical by title for determinism
      return a.project.title.localeCompare(b.project.title)
    })

  return scored.slice(0, Math.max(0, limit))
}
