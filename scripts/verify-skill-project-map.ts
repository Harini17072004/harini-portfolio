import { skillGroups, skills } from '../src/data/skills.ts'
import { projects } from '../src/data/projects.ts'
import {
  getProjectCountForSkill,
  getProjectsForSkill,
  getRelatedProjects,
  getSkillById,
  getSkillByTechLabel,
  getSkillIdsForProject,
  getUnmappedProjectTech,
  skillProjectRelations,
} from '../src/lib/skillProjectMap.ts'

type Result = { name: string; pass: boolean; detail?: string }
const results: Result[] = []

function ok(name: string, pass: boolean, detail = '') {
  results.push({ name, pass, detail })
  console.log(`${pass ? 'PASS' : 'FAIL'} | ${name}${detail ? ` | ${detail}` : ''}`)
}

function sameArray(actual: string[], expected: string[]) {
  return JSON.stringify([...actual].sort()) === JSON.stringify([...expected].sort())
}

ok('Exactly 18 skills', skills.length === 18, `count=${skills.length}`)
ok('Exactly 6 skill categories', skillGroups.length === 6, `count=${skillGroups.length}`)
ok('Unique skill IDs', new Set(skills.map((s) => s.id)).size === skills.length)
ok('Exactly 10 projects', projects.length === 10, `count=${projects.length}`)
ok('Unique project slugs', new Set(projects.map((p) => p.slug)).size === projects.length)

// Baseline mappings (portfolio-documented / source-verified where noted).
// Python includes Smart TV Movie Explorer because backend/requirements.txt was source-verified
// (Python FastAPI/SQLAlchemy/httpx/python-dotenv backend). It is not mapped by FastAPI name alone.
const expected: Record<string, string[]> = {
  python: [
    'loan-default-prediction',
    'vachik-voicelab',
    'smart-tv-movie-explorer',
    'corpus-intelligence',
    'driver-drowsiness-monitoring',
    'vaani-android-smart-speaker',
    'ehrs-fastapi',
  ],
  react: [
    'loan-default-prediction',
    'smart-tv-movie-explorer',
    'vaani-android-smart-speaker',
    'corpus-client-app',
    'ehrs-frontend-vite',
  ],
  fastapi: [
    'loan-default-prediction',
    'vachik-voicelab',
    'smart-tv-movie-explorer',
    'vaani-android-smart-speaker',
    'ehrs-fastapi',
  ],
  'rest-apis': ['corpus-client-app', 'ehrs-fastapi'],
  numpy: ['loan-default-prediction', 'vachik-voicelab'],
  pandas: ['loan-default-prediction'],
  html: ['vachik-voicelab'],
  css: ['vachik-voicelab'],
}

for (const [skillId, expectedSlugs] of Object.entries(expected)) {
  const actual = getProjectsForSkill(skillId).map((p) => p.slug)
  ok(
    `Mapping ${skillId} = ${expectedSlugs.length}`,
    sameArray(actual, expectedSlugs),
    `actual=[${actual.join(', ')}]`,
  )
}

ok('Smart TV Python mapping is evidence-based', getProjectsForSkill('python').some((p) => p.slug === 'smart-tv-movie-explorer'))
ok('REST API normalizes to rest-apis', getSkillByTechLabel('REST API')?.id === 'rest-apis')
ok('REST APIs normalizes to rest-apis', getSkillByTechLabel('REST APIs')?.id === 'rest-apis')

const relKeys = skillProjectRelations.map((r) => `${r.skillId}::${r.projectSlug}::${r.kind}`)
ok('No duplicate relations', new Set(relKeys).size === relKeys.length, `count=${relKeys.length}`)

// Forward/reverse consistency (default query excludes hosting).
let consistent = true
for (const project of projects) {
  for (const skillId of getSkillIdsForProject(project.slug)) {
    if (!getProjectsForSkill(skillId).some((p) => p.slug === project.slug)) consistent = false
  }
}
for (const skill of skills) {
  for (const project of getProjectsForSkill(skill.id)) {
    if (!getSkillIdsForProject(project.slug).includes(skill.id)) consistent = false
  }
}
ok('Forward/reverse consistency (default)', consistent)

ok('Unknown skill ID returns undefined', getSkillById('not-a-skill') === undefined)
ok('Unknown skill projects empty', getProjectsForSkill('not-a-skill').length === 0)
ok('Unknown skill count 0', getProjectCountForSkill('not-a-skill') === 0)

for (const skillId of ['sql', 'mysql', 'deep-learning-fundamentals', 'generative-ai-fundamentals', 'git', 'excel', 'power-bi', 'github'] as const) {
  ok(`Zero default match: ${skillId}`, getProjectCountForSkill(skillId) === 0, `count=${getProjectCountForSkill(skillId)}`)
}

ok('GitHub hosting relations kept separate', getProjectCountForSkill('github', { includeHosting: true }) === 3)
ok('Tailwind CSS not mapped to CSS skill', getSkillByTechLabel('Tailwind CSS') === undefined)
ok('SQLite not mapped to SQL/MySQL', getSkillByTechLabel('SQLite') === undefined)
ok('Matplotlib mapped by source-verified evidence', getProjectsForSkill('matplotlib').map((p) => p.slug).includes('loan-default-prediction'))
ok('ML fundamentals conceptual mapping includes loan+drowsiness', ['loan-default-prediction', 'driver-drowsiness-monitoring'].every((slug) => getProjectsForSkill('machine-learning-fundamentals').some((p) => p.slug === slug)))
ok('Corpus Intelligence ML mapping remains explicitly limited (present but portfolio evidence)', getProjectsForSkill('machine-learning-fundamentals').some((p) => p.slug === 'corpus-intelligence'))

const related = getRelatedProjects('loan-default-prediction', { limit: 5 })
ok('Related projects excludes current project', !related.some((r) => r.project.slug === 'loan-default-prediction'))
ok('Related projects deterministic', JSON.stringify(getRelatedProjects('loan-default-prediction', { limit: 5 }).map((r) => r.project.slug)) === JSON.stringify(related.map((r) => r.project.slug)))
ok('Related projects ranked by shared tech', related.length > 0, `top=${related.map((r) => `${r.project.slug}:${r.score}`).join(', ')}`)

ok('DroidLite has no default related projects', getRelatedProjects('droidlite').length === 0)
ok('Loan tech tags preserved', JSON.stringify(projects.find((p) => p.slug === 'loan-default-prediction')?.tech) === JSON.stringify(['Python', 'scikit-learn', 'FastAPI', 'React', 'Vite', 'Pandas', 'NumPy']))

// Unmapped tags are preserved (spot check)
const unmappedLoan = getUnmappedProjectTech(projects.find((p) => p.slug === 'loan-default-prediction')!)
ok('Unmapped tech preserved (scikit-learn/Vite)', unmappedLoan.includes('scikit-learn') && unmappedLoan.includes('Vite'))

const passed = results.filter((r) => r.pass).length
const failed = results.filter((r) => !r.pass).length
console.log(`---\nTOTAL ${passed}/${results.length} passed, ${failed} failed`)
if (failed > 0) process.exit(1)
