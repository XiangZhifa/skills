/**
 * run-tests.js - Mars3D Skill Test Runner
 * 
 * Native Node.js test runner using built-in assert module.
 * No external test frameworks (jest/mocha/vitest) required.
 * 
 * Usage: node tests/run-tests.js
 */

const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')
const assert = require('assert')

const SKILL_ROOT = path.resolve(__dirname, '..')
const TOOLS_PATH = path.join(SKILL_ROOT, 'scripts', 'mars3d-tools.js')
const INDEX_PATH = path.join(SKILL_ROOT, 'references', 'mars3d-index.json')
const ASSETS_DOCS_DIR = path.join(SKILL_ROOT, 'assets', 'docs')
const EVALS_PATH = path.join(__dirname, 'evals.json')

// Test results tracking
let passed = 0
let failed = 0
const results = []

/**
 * Run a CLI command and return output
 */
function runCommand(cmd, args) {
  return new Promise((resolve, reject) => {
    const proc = spawn('node', [TOOLS_PATH, cmd, ...args], {
      cwd: SKILL_ROOT,
      shell: true
    })
    
    let stdout = ''
    let stderr = ''
    
    proc.stdout.on('data', (data) => {
      stdout += data.toString()
    })
    
    proc.stderr.on('data', (data) => {
      stderr += data.toString()
    })
    
    proc.on('close', (code) => {
      resolve({ code, stdout, stderr })
    })
    
    proc.on('error', (err) => {
      reject(err)
    })
  })
}

/**
 * Load test cases from evals.json
 */
function loadEvals() {
  if (!fs.existsSync(EVALS_PATH)) {
    throw new Error(`evals.json not found at ${EVALS_PATH}`)
  }
  return JSON.parse(fs.readFileSync(EVALS_PATH, 'utf8'))
}

/**
 * Load the index for verification
 */
function loadIndex() {
  if (!fs.existsSync(INDEX_PATH)) {
    throw new Error(`Index not found at ${INDEX_PATH}. Run 'build' command first.`)
  }
  return JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'))
}

/**
 * Test TC-01: API search - PolylineEntity query
 */
async function testTC01() {
  const result = await runCommand('query', ['PolylineEntity'])
  
  assert(result.code === 0, `TC-01 failed: query command exited with code ${result.code}`)
  
  const data = JSON.parse(result.stdout)
  
  assert(data.className === 'PolylineEntity', `TC-01 failed: expected className PolylineEntity, got ${data.className}`)
  assert(data.filePath === 'PolylineEntity.html', `TC-01 failed: expected filePath PolylineEntity.html`)
  assert(Array.isArray(data.methods), `TC-01 failed: methods should be an array`)
  
  console.log('  TC-01 PASSED: PolylineEntity query')
  results.push({ id: 'TC-01', status: 'passed' })
}

/**
 * Test TC-02: Code generation - search for layer classes
 */
async function testTC02() {
  const result = await runCommand('search', ['Layer'])
  
  assert(result.code === 0, `TC-02 failed: search command exited with code ${result.code}`)
  
  const data = JSON.parse(result.stdout)
  
  assert(Array.isArray(data), `TC-02 failed: expected array results`)
  assert(data.length >= 5, `TC-02 failed: expected at least 5 results, got ${data.length}`)
  
  const hasLayer = data.some(item => item.className && item.className.includes('Layer'))
  assert(hasLayer, `TC-02 failed: results should include Layer classes`)
  
  console.log(`  TC-02 PASSED: Search returned ${data.length} Layer-related classes`)
  results.push({ id: 'TC-02', status: 'passed' })
}

/**
 * Test TC-03: Architecture explanation
 */
async function testTC03() {
  const result = await runCommand('dump-hierarchy', [])
  
  assert(result.code === 0, `TC-03 failed: dump-hierarchy exited with code ${result.code}`)
  
  const output = result.stdout
  
  assert(output.includes('Mars3D Class Hierarchy'), `TC-03 failed: missing hierarchy header`)
  
  console.log('  TC-03 PASSED: dump-hierarchy produces output')
  results.push({ id: 'TC-03', status: 'passed' })
}

/**
 * Test TC-04: Guided task - ArcGIS layer
 */
async function testTC04() {
  const result = await runCommand('query', ['ArcGisLayer'])
  
  assert(result.code === 0, `TC-04 failed: query ArcGisLayer exited with code ${result.code}`)
  
  const data = JSON.parse(result.stdout)
  
  assert(data.className === 'ArcGisLayer', `TC-04 failed: expected className ArcGisLayer`)
  assert(data.filePath === 'ArcGisLayer.html', `TC-04 failed: expected filePath ArcGisLayer.html`)
  
  console.log('  TC-04 PASSED: ArcGisLayer query')
  results.push({ id: 'TC-04', status: 'passed' })
}

/**
 * Test TC-05: Unknown class handling
 */
async function testTC05() {
  const result = await runCommand('query', ['NonExistentClass'])
  
  assert(result.code !== 0, `TC-05 failed: expected non-zero exit code for unknown class`)
  assert(result.stdout.toLowerCase().includes('not found') || result.stderr.includes('not found'), 
         `TC-05 failed: error message should contain "not found"`)
  
  console.log('  TC-05 PASSED: NonExistentClass correctly handled')
  results.push({ id: 'TC-05', status: 'passed' })
}

/**
 * Test TC-06: Index staleness detection
 */
async function testTC06() {
  const result = await runCommand('verify', [])
  
  assert(result.code === 0, `TC-06 failed: verify exited with code ${result.code}`)
  
  const output = result.stdout
  
  assert(output.includes('Verification Results'), `TC-06 failed: missing verification header`)
  assert(output.includes('Index classes') || output.includes('index'), `TC-06 failed: should show index stats`)
  
  console.log('  TC-06 PASSED: verify shows index stats')
  results.push({ id: 'TC-06', status: 'passed' })
}

/**
 * Test TC-07: Skill level detection - Map keyword
 */
async function testTC07() {
  const result = await runCommand('search', ['Map'])
  
  assert(result.code === 0, `TC-07 failed: search exited with code ${result.code}`)
  
  const data = JSON.parse(result.stdout)
  
  assert(Array.isArray(data), `TC-07 failed: expected array results`)
  assert(data.length > 0, `TC-07 failed: search for "Map" should return results`)
  
  console.log(`  TC-07 PASSED: search "Map" returned ${data.length} results`)
  results.push({ id: 'TC-07', status: 'passed' })
}

/**
 * Test TC-08: Index/HTML consistency check
 * Verifies that the index contains exactly the right number of classes
 * and that the HTML files in assets/docs/ match the count (excluding global.html, index.html per T6)
 */
async function testTC08() {
  const index = loadIndex()
  const output = await runCommand('verify', [])
  
  assert(output.code === 0, `TC-08 failed: verify exited with code ${output.code}`)
  
  // Check index stats - 399 classes expected (380 d.ts + 19 HTML-only plugins)
  // Note: global.html and index.html are excluded from index per T6 spec
  assert(index.stats, `TC-08 failed: index should have stats`)
  assert(index.stats.totalClasses === 399, `TC-08 failed: expected 399 classes, got ${index.stats.totalClasses}`)
  
  // Verify HTML count matches class count (with global.html and index.html already excluded)
  const htmlFiles = fs.readdirSync(ASSETS_DOCS_DIR).filter(f => f.endsWith('.html'))
  assert(htmlFiles.length === index.stats.totalClasses, 
         `TC-08 failed: HTML count (${htmlFiles.length}) doesn't match class count (${index.stats.totalClasses})`)
  
  // Verify special files are NOT in assets/docs
  assert(!htmlFiles.includes('global.html'), `TC-08 failed: global.html should not be in assets/docs/`)
  assert(!htmlFiles.includes('index.html'), `TC-08 failed: index.html should not be in assets/docs/`)
  
  console.log(`  TC-08 PASSED: Index has ${index.stats.totalClasses} classes, ${htmlFiles.length} HTML files (no global/index)`)
  results.push({ id: 'TC-08', status: 'passed' })
}

/**
 * Test TC-09: Examples catalog search - English keyword
 */
async function testTC09() {
  const result = await runCommand('find-example', ['polyline', '3'])

  assert(result.code === 0, `TC-09 failed: find-example exited with code ${result.code}`)

  const data = JSON.parse(result.stdout)

  assert(Array.isArray(data), `TC-09 failed: expected array, got ${typeof data}`)
  assert(data.length >= 3, `TC-09 failed: expected at least 3 results, got ${data.length}`)

  // Verify the first result has the expected schema
  const first = data[0]
  const requiredFields = ['title', 'category', 'fileName', 'path', 'mainPath', 'hasPannel']
  for (const field of requiredFields) {
    assert(field in first, `TC-09 failed: first result missing field "${field}"`)
  }

  // First hit should mention "Polyline" in the title (ranked by title-match score)
  assert(/Polyline/i.test(first.title),
    `TC-09 failed: first title should contain "Polyline", got "${first.title}"`)

  console.log(`  TC-09 PASSED: find-example "polyline" returned ${data.length} result(s), top: ${first.title}`)
  results.push({ id: 'TC-09', status: 'passed' })
}

/**
 * Test TC-10: Examples catalog search - Chinese keyword
 */
async function testTC10() {
  const result = await runCommand('find-example', ['热力图', '5'])

  assert(result.code === 0, `TC-10 failed: find-example exited with code ${result.code}`)

  const data = JSON.parse(result.stdout)

  assert(Array.isArray(data), `TC-10 failed: expected array`)
  assert(data.length >= 4, `TC-10 failed: expected at least 4 heatmap results, got ${data.length}`)

  // The majority of heatmap examples live under "可视化 > 普通可视化" (the
  // model heatmap sits under 3DTiles). Verify that the top result is in 可视化.
  assert(data[0].category && data[0].category.includes('可视化'),
    `TC-10 failed: top result should be in "可视化", got "${data[0].category}"`)

  // And verify the result titles actually mention heatmap (sanity check)
  const heatmapHits = data.filter(item => /热力图/.test(item.title)).length
  assert(heatmapHits >= 4,
    `TC-10 failed: expected at least 4 titles containing "热力图", got ${heatmapHits}`)

  console.log(`  TC-10 PASSED: find-example "热力图" returned ${data.length} result(s), top: ${data[0].title}`)
  results.push({ id: 'TC-10', status: 'passed' })
}

/**
 * Test TC-11: Examples catalog search - no match returns empty array
 */
async function testTC11() {
  const result = await runCommand('find-example', ['zzzzNoMatchKeyword', '5'])

  assert(result.code === 0, `TC-11 failed: find-example with no match should still exit 0, got ${result.code}`)

  const data = JSON.parse(result.stdout)

  assert(Array.isArray(data), `TC-11 failed: expected array, got ${typeof data}`)
  assert(data.length === 0, `TC-11 failed: expected empty array for no-match, got ${data.length} items`)

  console.log('  TC-11 PASSED: find-example returns [] for unknown keyword')
  results.push({ id: 'TC-11', status: 'passed' })
}

/**
 * Test TC-12: Examples catalog search - missing keyword errors
 */
async function testTC12() {
  const result = await runCommand('find-example', [])

  assert(result.code !== 0, `TC-12 failed: expected non-zero exit code when keyword is missing`)

  const combined = (result.stdout + result.stderr).toLowerCase()
  assert(combined.includes('keyword'),
    `TC-12 failed: error message should mention "keyword", got: ${combined}`)

  console.log('  TC-12 PASSED: find-example without keyword errors clearly')
  results.push({ id: 'TC-12', status: 'passed' })
}

/**
 * Main test runner
 */
async function main() {
  console.log('Mars3D Skill Test Runner')
  console.log('========================\n')
  
  // Verify prerequisites
  if (!fs.existsSync(TOOLS_PATH)) {
    console.error(`ERROR: mars3d-tools.js not found at ${TOOLS_PATH}`)
    process.exit(1)
  }
  
  if (!fs.existsSync(INDEX_PATH)) {
    console.error(`ERROR: mars3d-index.json not found at ${INDEX_PATH}`)
    console.error('Run "npm run build" or "node scripts/mars3d-tools.js build" first')
    process.exit(1)
  }
  
  // Load evals
  let evals
  try {
    evals = loadEvals()
    console.log(`Loaded ${evals.testCases.length} test cases from evals.json\n`)
  } catch (err) {
    console.error(`ERROR loading evals.json: ${err.message}`)
    process.exit(1)
  }
  
  // Run all tests
  const tests = [
    { name: 'TC-01', fn: testTC01 },
    { name: 'TC-02', fn: testTC02 },
    { name: 'TC-03', fn: testTC03 },
    { name: 'TC-04', fn: testTC04 },
    { name: 'TC-05', fn: testTC05 },
    { name: 'TC-06', fn: testTC06 },
    { name: 'TC-07', fn: testTC07 },
    { name: 'TC-08', fn: testTC08 },
    { name: 'TC-09', fn: testTC09 },
    { name: 'TC-10', fn: testTC10 },
    { name: 'TC-11', fn: testTC11 },
    { name: 'TC-12', fn: testTC12 },
  ]
  
  for (const test of tests) {
    try {
      await test.fn()
      passed++
    } catch (err) {
      console.error(`  ${test.name} FAILED: ${err.message}`)
      results.push({ id: test.name, status: 'failed', error: err.message })
      failed++
    }
  }
  
  // Summary
  console.log('\n========================')
  console.log(`Results: ${passed}/${tests.length} tests passed`)
  
  if (failed > 0) {
    console.log(`FAILED: ${failed} test(s)`)
    process.exit(1)
  } else {
    console.log('All tests passed!')
    process.exit(0)
  }
}

main().catch((err) => {
  console.error('Test runner error:', err)
  process.exit(1)
})