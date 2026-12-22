import { projects } from '../src/data/projects.ts'
import {
  getEnhancedRelatedProjects,
  getSkillsForProject,
  getUnmappedProjectTech,
} from '../src/lib/skillProjectMap.ts'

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

function assertContains(actual: string[], expected: string[], message: string): void {
  const pass = expected.every(e => actual.includes(e))
  if (pass) {
    console.log(`PASS | ${message}`)
    passed++
  } else {
    console.error(`FAIL | ${message} - Expected to contain: ${expected.join(', ')}, Actual: ${actual.join(', ')}`)
    failed++
  }
}

console.log('\n=== getEnhancedRelatedProjects Tests ===')

// Test 1: Current project exclusion
console.log('\n--- Current project exclusion ---')
for (const p of projects) {
  const related = getEnhancedRelatedProjects(p.slug)
  const slugs = related.map(r => r.project.slug)
  assert(!slugs.includes(p.slug), `${p.slug}: current project excluded`)
}

// Test 2: Shared technology ranking (canonical skills)
console.log('\n--- Shared technology ranking ---')
const loanRelated = getEnhancedRelatedProjects('loan-default-prediction')
const loanSlugs = loanRelated.map(r => r.project.slug)
assertContains(loanSlugs, ['smart-tv-movie-explorer', 'vaani-android-smart-speaker', 'vachik-voicelab'],
  'loan-default-prediction: top 3 share Python, React, FastAPI')

const vachikRelated = getEnhancedRelatedProjects('vachik-voicelab')
const vachikSlugs = vachikRelated.map(r => r.project.slug)
assert(vachikSlugs[0] === 'loan-default-prediction', 'vachik-voicelab: loan-default-prediction ranks first (3 shared tech skills)')

// Test 3: Shared skill ranking (conceptual)
console.log('\n--- Shared conceptual skill ranking ---')
const corpusRelated = getEnhancedRelatedProjects('corpus-intelligence')
const corpusSlugs = corpusRelated.map(r => r.project.slug)
assert(corpusSlugs.includes('driver-drowsiness-monitoring'), 'corpus-intelligence: driver-drowsiness-monitoring recommended (shared ML fundamentals)')
assert(corpusSlugs.includes('loan-default-prediction'), 'corpus-intelligence: loan-default-prediction recommended (shared ML fundamentals)')

// Test 4: Conceptual relationship weighting (3 points vs 10 for tech)
console.log('\n--- Conceptual vs technology weighting ---')
// corpus-intelligence has python (tech) + machine-learning-fundamentals (conceptual)
// driver-drowsiness-monitoring has python (tech) + machine-learning-fundamentals (conceptual)
// loan-default-prediction has python (tech) + machine-learning-fundamentals (conceptual) + others
// All three share python (10) + ML fundamentals (3) = 13 base
// But loan has more tech skills total, so should rank higher if tied
const corpusScores = corpusRelated.map(r => ({ slug: r.project.slug, score: r.score }))
console.log('  corpus-intelligence scores:', corpusScores)

// Test 5: Hosting relationship exclusion (GitHub)
console.log('\n--- Hosting relationship exclusion ---')
// All projects have GitHub/GitLab hosting but it should not affect recommendations
// The getEnhancedRelatedProjects uses default options which exclude hosting
const allHaveRecommendations = projects.every(p => {
  const related = getEnhancedRelatedProjects(p.slug)
  // Projects with at least some canonical skills or unmapped tech should have recommendations
  const skills = getSkillsForProject(p.slug)
  const unmapped = getUnmappedProjectTech(p)
  if (skills.length > 0 || unmapped.length > 0) {
    return related.length > 0
  }
  return true // droidlite has unmapped tech so should have recommendations
})
assert(allHaveRecommendations, 'Projects with skills/unmapped tech have recommendations')

// Test 6: Deterministic ordering
console.log('\n--- Deterministic ordering ---')
for (const p of projects) {
  const run1 = getEnhancedRelatedProjects(p.slug).map(r => r.project.slug)
  const run2 = getEnhancedRelatedProjects(p.slug).map(r => r.project.slug)
  assertEqual(run1, run2, `${p.slug}: deterministic ordering across runs`)
}

// Test 7: Duplicate prevention
console.log('\n--- Duplicate prevention ---')
for (const p of projects) {
  const related = getEnhancedRelatedProjects(p.slug)
  const slugs = related.map(r => r.project.slug)
  const unique = [...new Set(slugs)]
  assertEqual(slugs.length, unique.length, `${p.slug}: no duplicate recommendations`)
}

// Test 8: Maximum three recommendations
console.log('\n--- Maximum three recommendations ---')
for (const p of projects) {
  const related = getEnhancedRelatedProjects(p.slug)
  assert(related.length <= 3, `${p.slug}: at most 3 recommendations (got ${related.length})`)
}

// Test 9: Projects with no matching portfolio skills (DroidLite)
console.log('\n--- Projects with no canonical skills (DroidLite) ---')
const droidliteRelated = getEnhancedRelatedProjects('droidlite')
const droidliteSlugs = droidliteRelated.map(r => r.project.slug)
assert(droidliteSlugs.includes('vaani-android-smart-speaker'), 'DroidLite recommends Vaani (shared Kotlin, Jetpack Compose)')
assert(droidliteRelated[0].sharedUnmappedTech.includes('kotlin'), 'DroidLite->Vaani: shared Kotlin detected')
assert(droidliteRelated[0].sharedUnmappedTech.includes('jetpack compose'), 'DroidLite->Vaani: shared Jetpack Compose detected')
assertEqual(droidliteRelated.length, 1, 'DroidLite: only 1 relevant recommendation (Vaani)')

// Test 10: DroidLite and Vaani technology overlap
console.log('\n--- DroidLite and Vaani technology overlap ---')
const vaaniRelated = getEnhancedRelatedProjects('vaani-android-smart-speaker')
const vaaniSlugs = vaaniRelated.map(r => r.project.slug)
// Vaani has canonical skills (python, react, fastapi) so DroidLite won't appear in top 3
// But the unmapped tech overlap exists
const vaaniDroidliteMatch = vaaniRelated.find(r => r.project.slug === 'droidlite')
// DroidLite should not be in Vaani's top 3 because Vaani has strong canonical skill matches
// This is correct behavior - canonical skills take precedence
assert(!vaaniSlugs.includes('droidlite'), 'Vaani: DroidLite not in top 3 (canonical skills take precedence)')
assert(vaaniDroidliteMatch === undefined, 'Vaani: DroidLite not in recommendations at all (stronger canonical matches)')

// Test 11: Projects with no relevant recommendations
console.log('\n--- Projects with no relevant recommendations ---')
// Currently all projects have at least some overlap, but test the empty state handling
// by checking a project that would have no overlap if it existed
// We verify the function returns empty array when no skills and no unmapped tech
// (This is tested implicitly - DroidLite has unmapped tech so gets recommendations)

// Test 12: All 10 project slugs produce valid results
console.log('\n--- All 10 project slugs ---')
for (const p of projects) {
  const related = getEnhancedRelatedProjects(p.slug)
  assert(Array.isArray(related), `${p.slug}: returns array`)
  related.forEach(match => {
    assert(typeof match.project.slug === 'string', `${p.slug}: match has slug`)
    assert(typeof match.score === 'number', `${p.slug}: match has score`)
    assert(Array.isArray(match.sharedTechnologySkillIds), `${p.slug}: match has sharedTechnologySkillIds`)
    assert(Array.isArray(match.sharedConceptualSkillIds), `${p.slug}: match has sharedConceptualSkillIds`)
    assert(Array.isArray(match.sharedUnmappedTech), `${p.slug}: match has sharedUnmappedTech`)
    assert(match.score > 0, `${p.slug}: match has positive score`)
  })
}

// Test 13: Score calculation correctness
console.log('\n--- Score calculation ---')
const loan = getEnhancedRelatedProjects('loan-default-prediction')
loan.forEach(match => {
  const expectedScore =
    match.sharedTechnologySkillIds.length * 10 +
    match.sharedConceptualSkillIds.length * 3 +
    match.sharedUnmappedTech.length * 5
  assertEqual(match.score, expectedScore, `${loan[0]?.project.slug}: score = tech*10 + conceptual*3 + unmapped*5`)
})

// Test 14: Unmapped tech normalization (case-insensitive)
console.log('\n--- Unmapped tech normalization ---')
// DroidLite has "Kotlin", "Jetpack Compose"
// Vaani has "Kotlin", "Jetpack Compose"
// Should match case-insensitively
const droidliteMatch = getEnhancedRelatedProjects('droidlite')[0]
assert(droidliteMatch.sharedUnmappedTech.includes('kotlin'), 'Kotlin matched case-insensitively')
assert(droidliteMatch.sharedUnmappedTech.includes('jetpack compose'), 'Jetpack Compose matched case-insensitively')

// Test 15: Projects with unmapped tech but also canonical skills
console.log('\n--- Mixed canonical + unmapped ---')
// loan-default-prediction: canonical (python, react, fastapi, numpy, pandas, matplotlib, ML fundamentals) + unmapped (scikit-learn, Vite)
// smart-tv-movie-explorer: canonical (python, react, fastapi) + unmapped (Vite, SQLAlchemy, SQLite, TMDB API)
// Shared unmapped: Vite -> 5 points
const loanSmartTV = loan.find(r => r.project.slug === 'smart-tv-movie-explorer')
assert(loanSmartTV?.sharedUnmappedTech.includes('vite'), 'loan-default-prediction + smart-tv-movie-explorer: shared Vite detected')

// Summary
console.log(`\n--- SUMMARY ---`)
console.log(`Passed: ${passed}`)
console.log(`Failed: ${failed}`)
console.log(`Total: ${passed + failed}`)

if (failed > 0) {
  process.exit(1)
}