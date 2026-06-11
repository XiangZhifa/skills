/**
 * sync-watcher.js - Chokidar-based file watcher for project-to-user sync
 *
 * Watches:
 *   1. skills/mars3d/** → sync to user-level skill directory (preserving subdirs)
 *   2. *.html (project root) → sync to assets/docs/
 *
 * D19 boundary: Does NOT watch lib/mars3d/
 *
 * User-level path resolution (per plan):
 *   1. env MARS3D_SKILL_USER_PATH (highest)
 *   2. --user-path <path> arg (debug aid, overrides homedir default)
 *   3. <homedir>/.agents/skills/mars3d (lowest)
 *
 * Usage: node scripts/sync-watcher.js [--user-path <path>]
 */

const chokidar = require('chokidar')
const fs = require('fs')
const os = require('os')
const path = require('path')

// Project root is three levels up from scripts/ (scripts → mars3d → skills → project)
const PROJECT_ROOT = path.resolve(__dirname, '../../..')

// Parse --user-path argument (debug aid, overrides homedir default)
const argIdx = process.argv.indexOf('--user-path')
const USER_PATH_ARG = argIdx !== -1 ? process.argv[argIdx + 1] : null

// Returns the homedir-based default user-skill path
function resolveUserPath() {
  return path.join(os.homedir(), '.agents', 'skills', 'mars3d')
}

// Priority: env > arg (debug aid) > homedir default
const USER_SKILL_PATH = process.env.MARS3D_SKILL_USER_PATH || USER_PATH_ARG || resolveUserPath()

// Sync sources and targets
const SKILLS_SOURCE = path.resolve(PROJECT_ROOT, 'skills', 'mars3d')
const SKILLS_TARGET = USER_SKILL_PATH
const HTML_SOURCE = path.resolve(PROJECT_ROOT)
const HTML_TARGET = path.resolve(PROJECT_ROOT, 'skills', 'mars3d', 'assets', 'docs')

// Exclude lib/mars3d/ (D19 boundary) and deps
const ignored = [
  '**/lib/mars3d/**',
  '**/node_modules/**',
  '**/.git/**'
]

// Ensure a directory exists (creates parents)
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

// Sync srcPath → destPath, preserving relative subdir within targetBase
function syncFile(srcPath, targetBase, relativePath) {
  const destPath = path.join(targetBase, relativePath)
  ensureDir(path.dirname(destPath))
  try {
    fs.copyFileSync(srcPath, destPath)
    console.log(`[SYNC] ${srcPath} -> ${destPath}`)
  } catch (err) {
    console.error(`[ERROR] Failed to sync ${srcPath}: ${err.message}`)
  }
}

// Watch patterns
const watchPatterns = [
  path.join(SKILLS_SOURCE, '**'),
  path.join(HTML_SOURCE, '*.html')
]

console.log('=== Mars3D Sync Watcher ===')
console.log(`Project root: ${PROJECT_ROOT}`)
console.log()
console.log('Watched paths:')
console.log(`  1. ${SKILLS_SOURCE}`)
console.log(`  2. ${HTML_SOURCE}/*.html`)
console.log()
console.log('Sync targets:')
console.log(`  1. ${SKILLS_SOURCE} -> ${SKILLS_TARGET}`)
console.log(`  2. ${HTML_SOURCE}/*.html -> ${HTML_TARGET}`)
console.log()
console.log('D19 boundary: lib/mars3d/ is excluded')
console.log()
console.log('Starting watcher... (Ctrl+C to stop)')

// Initialize watcher
const watcher = chokidar.watch(watchPatterns, {
  ignored,
  ignoreInitial: true,
  awaitWriteFinish: {
    stabilityThreshold: 100,
    pollInterval: 50
  },
  persistent: true
})

// Single sync dispatch for both 'add' and 'change' events
function handleEvent(srcPath) {
  // Project root HTML → assets/docs/ (use basename, no subdirs)
  if (!srcPath.startsWith(SKILLS_SOURCE) && srcPath.endsWith('.html')) {
    syncFile(srcPath, HTML_TARGET, path.basename(srcPath))
    return
  }
  // Skill files → user-level skill dir, preserve relative subdir
  if (srcPath.startsWith(SKILLS_SOURCE)) {
    const relativePath = path.relative(SKILLS_SOURCE, srcPath)
    syncFile(srcPath, SKILLS_TARGET, relativePath)
  }
}

watcher.on('add', handleEvent)
watcher.on('change', handleEvent)

watcher.on('error', (err) => {
  console.error(`[ERROR] Watcher error: ${err.message}`)
})

watcher.on('ready', () => {
  console.log('Watcher ready')
})

// Graceful shutdown on SIGINT / SIGTERM
let shuttingDown = false
function gracefulShutdown() {
  if (shuttingDown) return
  shuttingDown = true
  console.log('\nStopping watcher...')
  watcher.close().then(() => {
    console.log('Watcher stopped')
    process.exit(0)
  })
}

process.on('SIGINT', gracefulShutdown)
process.on('SIGTERM', gracefulShutdown)
