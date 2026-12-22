import { projects } from '../src/data/projects.ts'
import {
  normalizeSearchTerm,
  projectMatchesSearch,
  filterProjectsBySearch,
  filterProjectsBySkill,
  filterProjectsByCategory,
  filterProjectsByType,
  filterProjectsCombined,
  getFilteredProjects,
  getSkillProjectCount,
  getSearchProjectCount,
  getCombinedFilterCount,
  isValidSkillId,
  isValidCategory,
  allSkillIds,
} from '../src/lib/projectFilters.ts'
import { getProjectsForSkill } from '../src/lib/skillProjectMap.ts'

// Test utilities
let passed = 0
let failed = 0

function assert(condition: boolean, message: string): void {
  if (condition) {
    console.log(`PASS | ${message}`)
    passed++
  } else {
    console.error(`FAIL | ${message}`)
    failed++
  }
}

function assertEqual(actual: unknown, expected: unknown, message: string): void {
  const pass = JSON.stringify(actual) === JSON.stringify(expected)
  if (pass) {
    console.log(`PASS | ${message}`)
    passed++
  } else {
    console.error(`FAIL | ${message} - Expected: ${JSON.stringify(expected)}, Actual: ${JSON.stringify(actual)}`)
    failed++
  }
}

// Test normalizeSearchTerm
console.log('\n--- normalizeSearchTerm ---')
assertEqual(normalizeSearchTerm('  Python  '), 'python', 'Trims and lowercases')
assertEqual(normalizeSearchTerm('Machine Learning'), 'machine learning', 'Handles spaces')
assertEqual(normalizeSearchTerm('  Fast   API  '), 'fast api', 'Collapses multiple spaces')

// Test projectMatchesSearch
console.log('\n--- projectMatchesSearch ---')
const loanProject = projects.find(p => p.slug === 'loan-default-prediction')!
assert(projectMatchesSearch(loanProject, 'loan'), 'Matches title')
assert(projectMatchesSearch(loanProject, 'prediction'), 'Matches description')
assert(projectMatchesSearch(loanProject, 'python'), 'Matches tech')
assert(projectMatchesSearch(loanProject, 'scikit-learn'), 'Matches tech (scikit-learn)')
assert(projectMatchesSearch(loanProject, 'machine learning'), 'Matches skill name (conceptual)')
assert(!projectMatchesSearch(loanProject, 'nonexistent'), 'No match for unrelated term')

// Test filterProjectsBySearch
console.log('\n--- filterProjectsBySearch ---')
const pythonResults = filterProjectsBySearch(projects, 'python')
assertEqual(pythonResults.length, 7, 'Python search returns 7 projects')
const loanResults = filterProjectsBySearch(projects, 'loan')
assertEqual(loanResults.length, 1, 'Loan search returns 1 project')
const emptyResults = filterProjectsBySearch(projects, 'nonexistent')
assertEqual(emptyResults.length, 0, 'Empty search returns 0 projects')
const allResults = filterProjectsBySearch(projects, '')
assertEqual(allResults.length, 10, 'Empty string returns all projects')

// Test filterProjectsBySkill
console.log('\n--- filterProjectsBySkill ---')
const pythonProjects = filterProjectsBySkill(projects, 'python')
assertEqual(pythonProjects.length, 7, 'Python skill returns 7 projects')
const reactProjects = filterProjectsBySkill(projects, 'react')
assertEqual(reactProjects.length, 5, 'React skill returns 5 projects')
const sqlProjects = filterProjectsBySkill(projects, 'sql')
assertEqual(sqlProjects.length, 0, 'SQL skill returns 0 projects (no tech/conceptual mapping)')

// Test filterProjectsByCategory
console.log('\n--- filterProjectsByCategory ---')
const aiMlProjects = filterProjectsByCategory(projects, 'AI/ML')
assertEqual(aiMlProjects.length, 3, 'AI/ML category returns 3 projects')
const fullStackProjects = filterProjectsByCategory(projects, 'Full-Stack')
assertEqual(fullStackProjects.length, 3, 'Full-Stack category returns 3 projects')
const androidProjects = filterProjectsByCategory(projects, 'Android')
assertEqual(androidProjects.length, 1, 'Android category returns 1 project')
const backendProjects = filterProjectsByCategory(projects, 'Backend')
assertEqual(backendProjects.length, 1, 'Backend category returns 1 project')
const openSourceProjects = filterProjectsByCategory(projects, 'Open Source')
assertEqual(openSourceProjects.length, 2, 'Open Source category returns 2 projects')
const invalidCategory = filterProjectsByCategory(projects, 'Invalid')
assertEqual(invalidCategory.length, 10, 'Invalid category returns all projects')

// Test filterProjectsByType
console.log('\n--- filterProjectsByType ---')
const personalProjects = filterProjectsByType(projects, 'Personal Project')
assertEqual(personalProjects.length, 7, 'Personal Project type returns 7 projects')
const mlProjects = filterProjectsByType(projects, 'Machine Learning Project')
assertEqual(mlProjects.length, 3, 'Machine Learning Project type returns 3 projects')
const openSourceContrib = filterProjectsByType(projects, 'Open Source Contribution')
assertEqual(openSourceContrib.length, 3, 'Open Source Contribution type returns 3 projects')
const allTypes = filterProjectsByType(projects, 'All')
assertEqual(allTypes.length, 10, 'All type returns all projects')

// Test filterProjectsCombined (skill AND category)
console.log('\n--- filterProjectsCombined ---')
const pythonAndAIML = filterProjectsCombined(projects, 'python', 'AI/ML')
assertEqual(pythonAndAIML.length, 3, 'Python + AI/ML returns 3 projects')
const pythonAndFullStack = filterProjectsCombined(projects, 'python', 'Full-Stack')
assertEqual(pythonAndFullStack.length, 3, 'Python + Full-Stack returns 3 projects')
const reactAndOpenSource = filterProjectsCombined(projects, 'react', 'Open Source')
assertEqual(reactAndOpenSource.length, 2, 'React + Open Source returns 2 projects')
const noSkillCategory = filterProjectsCombined(projects, null, 'AI/ML')
assertEqual(noSkillCategory.length, 3, 'No skill + AI/ML returns 3 projects')

// Test getFilteredProjects (combined: skill + category + search)
console.log('\n--- getFilteredProjects ---')
const filtered1 = getFilteredProjects(projects, 'python', 'AI/ML', '')
assertEqual(filtered1.length, 3, 'Python + AI/ML + no search = 3')
const filtered2 = getFilteredProjects(projects, 'python', 'AI/ML', 'loan')
assertEqual(filtered2.length, 1, 'Python + AI/ML + loan = 1 (Loan Default Prediction)')
const filtered3 = getFilteredProjects(projects, null, '', 'react')
assertEqual(filtered3.length, 5, 'No skill + no category + react search = 5')

// Test counts
console.log('\n--- Count functions ---')
assertEqual(getSkillProjectCount('python'), 7, 'Python skill count = 7')
assertEqual(getSkillProjectCount('react'), 5, 'React skill count = 5')
assertEqual(getSearchProjectCount(projects, 'python'), 7, 'Python search count = 7')
assertEqual(getSearchProjectCount(projects, 'loan'), 1, 'Loan search count = 1')
assertEqual(getCombinedFilterCount(projects, 'python', 'AI/ML'), 3, 'Python + AI/ML count = 3')
assertEqual(getCombinedFilterCount(projects, null, 'AI/ML'), 3, 'No skill + AI/ML count = 3')

// Test validation functions
console.log('\n--- Validation functions ---')
assert(isValidSkillId('python'), 'python is valid skill ID')
assert(isValidSkillId('react'), 'react is valid skill ID')
assert(!isValidSkillId('invalid-skill'), 'invalid-skill is not valid')
assert(isValidCategory('AI/ML'), 'AI/ML is valid category')
assert(isValidCategory('Full-Stack'), 'Full-Stack is valid category')
assert(!isValidCategory('Invalid'), 'Invalid is not valid category')
assertEqual(allSkillIds.length, 18, '18 skill IDs exported')

// Test that canonical relationships are used
console.log('\n--- Canonical relationship verification ---')
const pythonProjectsFromMap = getProjectsForSkill('python')
assertEqual(pythonProjectsFromMap.length, 7, 'getProjectsForSkill python = 7')
const pythonProjectSlugs = pythonProjectsFromMap.map(p => p.slug).sort()
const expectedPythonSlugs = [
  'loan-default-prediction',
  'vachik-voicelab',
  'smart-tv-movie-explorer',
  'corpus-intelligence',
  'driver-drowsiness-monitoring',
  'vaani-android-smart-speaker',
  'ehrs-fastapi',
].sort()
assertEqual(pythonProjectSlugs, expectedPythonSlugs, 'Python project slugs match canonical mapping')

// Summary
console.log(`\n--- SUMMARY ---`)
console.log(`Passed: ${passed}`)
console.log(`Failed: ${failed}`)
console.log(`Total: ${passed + failed}`)

if (failed > 0) {
  process.exit(1)
}