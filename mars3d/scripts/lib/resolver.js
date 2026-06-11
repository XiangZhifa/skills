/**
 * Class name resolver with exact + fuzzy search
 * Zero dependencies - pure JS implementation
 */

const path = require('path')
const fs = require('fs')

// D19 boundary: resolve d.ts from skill's references/ directory.
// __dirname is skills/mars3d/scripts/lib/; ../.. goes to skills/mars3d/
const DTS_PATH = path.resolve(__dirname, '../../references/mars3d.d.ts')

let classIndex = null

/**
 * Load and parse the mars3d.d.ts to build class index
 */
function loadIndex() {
  if (classIndex) return classIndex

  const content = fs.readFileSync(DTS_PATH, 'utf-8')
  const lines = content.split('\n')

  classIndex = []
  let currentClass = null

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()

    // Match class declarations
    const classMatch = line.match(/^declare class (\w+)/)
    if (classMatch) {
      if (currentClass) {
        classIndex.push(currentClass)
      }
      currentClass = {
        name: classMatch[1],
        filePath: null,
        methods: []
      }
      continue
    }

    // Match interface declarations
    const interfaceMatch = line.match(/^declare interface (\w+)/)
    if (interfaceMatch) {
      if (currentClass) {
        classIndex.push(currentClass)
      }
      currentClass = {
        name: interfaceMatch[1],
        filePath: null,
        methods: []
      }
      continue
    }

    // Extract method names from current class
    if (currentClass) {
      const methodMatch = line.match(/^\s+(\w+)\s*\(/)
      if (methodMatch && !line.startsWith('//')) {
        currentClass.methods.push(methodMatch[1])
      }
    }
  }

  if (currentClass) {
    classIndex.push(currentClass)
  }

  return classIndex
}

/**
 * Convert class name to HTML file path
 */
function classNameToFilePath(className) {
  return `${className}.html`
}

/**
 * Exact match - case-insensitive
 */
function exactMatch(input, index) {
  const lower = input.toLowerCase()
  return index.find(c => c.name.toLowerCase() === lower) || null
}

/**
 * Fuzzy match - partial match + strip common suffixes
 */
function fuzzyMatch(input, index) {
  const inputLower = input.toLowerCase()

  // Try partial match first
  const partial = index.find(c =>
    c.name.toLowerCase().includes(inputLower) ||
    inputLower.includes(c.name.toLowerCase())
  )
  if (partial) return partial

  // Strip suffixes and try again
  const suffixes = ['Entity', 'Layer', 'Primitive', 'Util', 'Control', 'Widget', 'Tool', 'Manager']
  let stripped = input

  for (const suffix of suffixes) {
    if (stripped.endsWith(suffix)) {
      stripped = stripped.slice(0, -suffix.length)
      const strippedLower = stripped.toLowerCase()
      const match = index.find(c => c.name.toLowerCase() === strippedLower)
      if (match) return match
    }
  }

  return null
}

/**
 * Resolve a class name with exact + fuzzy search
 * @param {string} input - Class name to resolve
 * @param {Object} [indexData] - Optional mars3d-index.json data to use instead of loading from d.ts
 * @returns {{ className: string, filePath: string, methods: string[] } | null}
 */
function resolveClassName(input, indexData) {
  if (!input || typeof input !== 'string') return null

  // Build index from provided index data or load from d.ts
  let index
  if (indexData && indexData.classes) {
    // Use classes from mars3d-index.json (object keyed by className)
    index = Object.values(indexData.classes).map(c => ({
      name: c.name,
      filePath: classNameToFilePath(c.name),
      methods: c.methods ? c.methods.map(m => m.name || m) : []
    }))
  } else {
    index = loadIndex()
  }

  // Step 1: Exact match (case-insensitive)
  let result = exactMatch(input, index)
  if (result) {
    return {
      className: result.name,
      filePath: classNameToFilePath(result.name),
      methods: result.methods
    }
  }

  // Step 2: Fuzzy match
  result = fuzzyMatch(input, index)
  if (result) {
    return {
      className: result.name,
      filePath: classNameToFilePath(result.name),
      methods: result.methods
    }
  }

  return null
}

/**
 * Search classes by query string
 * @param {string} query - Search query
 * @param {Array|Object} [indexArg] - Index to search (uses internal classIndex if not provided)
 * @param {number} [limit=10] - Max results to return
 * @returns {Array<{ className: string, filePath: string, methods: string[] }>}
 */
function fuzzySearch(query, indexArg, limit = 10) {
  if (!query || typeof query !== 'string') return []

  // Use provided index or load from d.ts
  let index
  if (indexArg) {
    // If indexArg is the mars3d-index.json format (has byLetter keys, classes is array with numeric keys)
    if (indexArg.byLetter) {
      // Flatten byLetter array into class list
      const classes = []
      for (const letter of Object.values(indexArg.byLetter)) {
        if (Array.isArray(letter)) {
          for (const item of letter) {
            if (item && item.name) {
              classes.push({
                name: item.name,
                methods: []
              })
            }
          }
        }
      }
      index = classes
    } else if (Array.isArray(indexArg)) {
      index = indexArg
    } else {
      index = []
    }
  } else {
    index = loadIndex()
  }
  
  const queryLower = query.toLowerCase()

  // Direct match scoring
  const scored = index.map(c => {
    const nameLower = c.name.toLowerCase()
    let score = 0

    // Exact start match
    if (nameLower.startsWith(queryLower)) score += 100
    // Contains match
    else if (nameLower.includes(queryLower)) score += 50
    // Partial match on word boundaries
    else if (fuzzyContains(nameLower, queryLower)) score += 25

    return { class: c, score }
  })

  // Filter and sort by score
  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => ({
      className: s.class.name,
      filePath: classNameToFilePath(s.class.name),
      methods: s.class.methods
    }))
}

/**
 * Check if text contains all characters of query in order (fuzzy contains)
 */
function fuzzyContains(text, query) {
  let ti = 0
  for (let qi = 0; qi < query.length; qi++) {
    const char = query[qi]
    const idx = text.indexOf(char, ti)
    if (idx === -1) return false
    ti = idx + 1
  }
  return true
}

module.exports = {
  resolveClassName,
  fuzzySearch,
  loadIndex
}