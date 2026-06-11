/**
 * mars3d-index - Index builder for mars3d API documentation
 * Reads d.ts for class signatures and HTML files for descriptions/examples.
 * Skips `global.html` and `index.html` (per T6 spec).
 */

const fs = require('fs')
const path = require('path')

// Cap per-class method array size in the output index to keep file size manageable.
const METHOD_LIMIT_PER_CLASS = 20

// Try to extract a version string from the d.ts header comment block.
function extractDtsVersion(content) {
  const m = content.match(/版本信息：v?(\d+\.\d+\.\d+)/)
  return m ? m[1] : 'unknown'
}

/**
 * Join multi-line declarations into single lines.
 * Handles patterns like:
 *   methodName(\n  param1: type;\n  param2: type;\n): returnType;
 *   constructor(\n  options: { ... }\n);
 *
 * Strategy: walk lines, when we see a declaration start (method/constructor/property
 * with open paren or colon but no terminator on this line), accumulate lines until
 * we find the closing `;` at the appropriate indentation level.
 */
function joinMultilineDeclarations(block) {
  const lines = block.split('\n')
  const result = []
  let buffer = ''

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const trimmed = line.trim()

    // Skip empty lines and JSDoc comments
    if (!trimmed || trimmed.startsWith('*') || trimmed.startsWith('//')) {
      if (buffer) {
        buffer += ' ' + trimmed
      } else {
        result.push(line)
      }
      continue
    }

    // If we're in a buffer (multi-line declaration)
    if (buffer) {
      buffer += ' ' + trimmed
      // Check if the line ends with `;` (declaration end) or `}` (object/array end)
      if (trimmed.endsWith(';') || (trimmed === '}' && buffer.includes('{'))) {
        // Wait - we need to be careful. Only close if balanced.
        // A simple heuristic: count braces and parens.
        const opens = (buffer.match(/[\{\[\(]/g) || []).length
        const closes = (buffer.match(/[\}\]\)]/g) || []).length
        if (opens === closes || trimmed === '}' || trimmed.endsWith('};')) {
          result.push(buffer)
          buffer = ''
        }
      }
      continue
    }

    // Detect declaration start: indented identifier, but not the class start itself
    // Heuristic: line starts with 4+ spaces OR tab, then identifier, then ( or :
    // Exclude lines that are already single-line declarations
    const isDeclarationStart = /^\s{2,}(readonly\s+|static\s+|public\s+|private\s+|protected\s+|abstract\s+|async\s+)*\w+/.test(line)

    if (isDeclarationStart) {
      // Check if this line is already complete (ends with `;` or has balanced braces)
      const opens = (line.match(/[\{\[\(]/g) || []).length
      const closes = (line.match(/[\}\]\)]/g) || []).length

      if (opens === closes && (trimmed.endsWith(';') || trimmed.endsWith('}'))) {
        // Single-line declaration, push as-is
        result.push(line)
      } else {
        // Multi-line: start buffer
        buffer = line
        // If this line already ends with `;` somehow, we wouldn't be here
      }
    } else {
      // Not a declaration (could be class start, JSDoc start, etc.)
      result.push(line)
    }
  }

  if (buffer) {
    // Unclosed buffer - push as-is (shouldn't happen in valid d.ts)
    result.push(buffer)
  }

  return result.join('\n')
}

/**
 * Parse d.ts file to extract class declarations with methods, params, return types
 * @param {string} content - The d.ts file content
 * @returns {Map<string, ClassInfo>} Map of class name to class info
 */
function parseDts(content) {
  const classes = new Map()

  // First pass: collect all `declare class X` declarations (with or without `extends`)
  // This ensures root classes (no extends) are also registered
  const classHeadPattern = /^declare class (\w+)(?:<[^>]+>)?(?:\s+extends\s+(\w+))?/gm
  let match
  while ((match = classHeadPattern.exec(content)) !== null) {
    const [, className, extendsClass] = match
    if (!classes.has(className)) {
      classes.set(className, {
        name: className,
        type: 'class',
        extends: extendsClass || null,
        methods: [],
        properties: [],
        source: 'd.ts'
      })
    }
  }

  // We need to parse sections between class declarations
  const classBlocks = content.split(/^declare class/m)
  
  for (const block of classBlocks) {
    // Pre-process: join multi-line declarations into single lines
    const normalized = joinMultilineDeclarations(block)
    const lines = normalized.split('\n')
    let currentClass = null
    let inClass = false

    for (const line of lines) {
      // Check if this line starts a new class
      // Handle leading whitespace (block may start with " ClassName extends Parent {")
      // Also support classes without extends (e.g., "class BaseClass {")
      const classStart = line.match(/^\s*(\w+)(?:<[^>]+>)?(?:\s+extends\s+(\w+))?/)
      if (classStart) {
        const candidate = classStart[1]
        // Filter out non-class keywords that might match this pattern
        if (candidate && !['readonly', 'static', 'public', 'private', 'protected', 'abstract', 'export', 'declare'].includes(candidate)) {
          // Verify this is actually a class start (has brace on same line OR is followed by class body)
          // Check if 'extends' is present OR this is a known class from first pass
          if (classStart[2] || classes.has(candidate)) {
            currentClass = candidate
            inClass = true
            continue
          }
        }
      }

      if (currentClass && inClass) {
        // Skip lines that are part of nested namespaces
        if (line.match(/^\s*declare\s+namespace/)) {
          currentClass = null
          inClass = false
          continue
        }

        // Try to parse a method/constructor declaration.
        // After joinMultilineDeclarations, multi-line signatures are on one line.
        const declInfo = parseDeclaration(line)
        if (declInfo) {
          const { kind, name, params, returnType } = declInfo
          const classData = classes.get(currentClass)
          if (classData) {
            if (kind === 'method' || kind === 'constructor') {
              classData.methods.push({
                name: kind === 'constructor' ? 'constructor' : name,
                params,
                returnType: returnType || 'any',
                isConstructor: kind === 'constructor'
              })
            } else if (kind === 'static') {
              classData.methods.push({
                name: 'static_' + name,
                params,
                returnType: returnType || 'any',
                isStatic: true
              })
            } else if (kind === 'property') {
              classData.properties.push({
                name,
                type: returnType || 'any',
                optional: name.endsWith('?') || /:\s*\w+\?/.test(line)
              })
            } else if (kind === 'readonly') {
              classData.properties.push({
                name,
                type: returnType || 'any',
                readonly: true
              })
            }
          }
          continue
        }
      }
    }
  }

  return classes
}

/**
 * Split a parameter string on top-level commas.
 * Handles nested generics, parens, and objects.
 */
function splitParams(paramsStr) {
  const result = []
  let depth = 0
  let current = ''
  
  for (let i = 0; i < paramsStr.length; i++) {
    const ch = paramsStr[i]
    if (ch === '<' || ch === '(' || ch === '{' || ch === '[') depth++
    else if (ch === '>' || ch === ')' || ch === '}' || ch === ']') depth--
    else if (ch === ',' && depth === 0) {
      result.push(current)
      current = ''
      continue
    }
    current += ch
  }
  
  if (current.trim()) result.push(current)
  return result
}

/**
 * Parse a single declaration line and return structured info.
 * Handles: methods, constructors, static methods, properties, readonly properties.
 * Returns null if the line is not a valid declaration.
 */
function parseDeclaration(line) {
  // Must start with whitespace (member of class body)
  if (!/^\s{2,}/.test(line)) return null

  const trimmed = line.trim()
  // Skip empty / comments
  if (!trimmed || trimmed.startsWith('*') || trimmed.startsWith('//')) return null

  // Detect modifiers
  let kind = 'method'
  let workLine = trimmed
  
  if (workLine.startsWith('readonly ')) {
    kind = 'readonly'
    workLine = workLine.substring('readonly '.length)
  } else if (workLine.startsWith('static ')) {
    kind = 'static'
    workLine = workLine.substring('static '.length)
  } else if (workLine.startsWith('public ')) {
    workLine = workLine.substring('public '.length)
  } else if (workLine.startsWith('private ')) {
    workLine = workLine.substring('private '.length)
  } else if (workLine.startsWith('protected ')) {
    workLine = workLine.substring('protected '.length)
  } else if (workLine.startsWith('abstract ')) {
    workLine = workLine.substring('abstract '.length)
  } else if (workLine.startsWith('async ')) {
    workLine = workLine.substring('async '.length)
  }

  // Must end with `;`
  if (!workLine.endsWith(';')) return null
  workLine = workLine.slice(0, -1)  // Remove trailing `;`

  // Match method/constructor: name(params): returnType
  // Use paren-balanced matching
  const openParenIdx = workLine.indexOf('(')
  if (openParenIdx > 0) {
    const name = workLine.substring(0, openParenIdx).trim()
    // Validate name
    if (!/^\w+$/.test(name)) return null
    if (name === 'constructor') kind = 'constructor'
    
    // Find matching close paren
    // Only track (), {}, [] for depth. <>, => are type syntax, transparent for paren matching.
    let depth = 0
    let closeParenIdx = -1
    for (let i = openParenIdx; i < workLine.length; i++) {
      if (workLine[i] === '(' || workLine[i] === '{' || workLine[i] === '[') {
        depth++
      } else if (workLine[i] === ')' || workLine[i] === '}' || workLine[i] === ']') {
        depth--
        if (depth === 0 && workLine[i] === ')') {
          closeParenIdx = i
          break
        }
      }
    }
    if (closeParenIdx === -1) return null
    
    const paramsStr = workLine.substring(openParenIdx + 1, closeParenIdx)
    const afterParens = workLine.substring(closeParenIdx + 1).trim()
    
    // After `)` we expect optional `:` and return type
    let returnType = null
    if (afterParens.startsWith(':')) {
      returnType = afterParens.substring(1).trim() || 'any'
    }

    // Parse params
    const params = []
    if (paramsStr.trim()) {
      const paramParts = splitParams(paramsStr)
      for (const part of paramParts) {
        const pt = part.trim()
        if (!pt) continue
        const paramMatch = pt.match(/^(\w+)(\?)?:\s*(.+?)(?:\s*=\s*(.+))?$/)
        if (paramMatch) {
          const [, pname, poptional, ptype, pdefault] = paramMatch
          params.push({
            name: pname,
            type: ptype.trim(),
            optional: !!poptional || pdefault !== undefined
          })
        } else {
          // Anonymous param (e.g., destructuring) - skip
          params.push({ name: '_', type: pt, optional: false })
        }
      }
    }

    return { kind, name, params, returnType }
  }

  // Match property: name?: type  (no parens, has colon)
  if (kind === 'readonly' || kind === 'method') {
    const propMatch = workLine.match(/^(\w+)(\?)?:\s*(.+)$/)
    if (propMatch) {
      const [, pname, poptional, ptype] = propMatch
      // Make sure it's not a function type (would have `=>` or `(`)
      if (ptype.includes('=>') || ptype.includes('(')) {
        // Function-typed property, treat as method
        return { kind: 'method', name: pname, params: [], returnType: ptype.trim() }
      }
      return { kind: kind === 'readonly' ? 'readonly' : 'property', name: pname, params: [], returnType: ptype.trim() }
    }
  }

  return null
}

/**
 * Scan HTML files to find class names and extract descriptions
 * @param {string} htmlDir - Directory containing HTML documentation files
 * @returns {Map<string, HtmlInfo>} Map of class name to HTML info
 */
function scanHtmlFiles(htmlDir) {
  const htmlInfo = new Map()

  if (!fs.existsSync(htmlDir)) {
    console.warn(`HTML directory does not exist: ${htmlDir}`)
    return htmlInfo
  }

  // Per T6 spec: skip global.html (重复) and index.html (首页)
  const EXCLUDED_FILES = new Set(['global.html', 'index.html'])
  
  const files = fs.readdirSync(htmlDir).filter(f => 
    f.endsWith('.html') && !EXCLUDED_FILES.has(f)
  )

  for (const file of files) {
    const className = path.basename(file, '.html')
    const content = fs.readFileSync(path.join(htmlDir, file), 'utf8')

    // Extract description
    let description = ''
    const descMatch = content.match(/<div class="description">\s*<p>([^<]+)<\/p>/)
    if (descMatch) {
      description = descMatch[1]
    }

    // Extract constructor signature
    let signature = ''
    const sigMatch = content.match(/<h4 class="name"[^>]*>.*?new\s+(\w+)<span class="signature">\(([^)]*)\)<\/span>/s)
    if (sigMatch) {
      signature = `new ${sigMatch[1]}(${sigMatch[2]})`
    }

    // Extract examples count
    let examplesCount = 0
    const examplesMatches = content.match(/<h4>.*?示例.*?<\/h4>/gi)
    if (examplesMatches) {
      examplesCount = examplesMatches.length
    }

    htmlInfo.set(className, {
      name: className,
      file,
      description,
      signature,
      examplesCount,
      hasExamples: examplesCount > 0
    })
  }

  return htmlInfo
}

/**
 * Build the complete index by merging d.ts and HTML data
 * @param {Object} options
 * @param {string} options.htmlDir - Directory containing HTML documentation files
 * @param {string} options.dtsFile - Path to the mars3d.d.ts file
 * @param {string} options.outputPath - Path for output JSON file
 * @returns {Object} The complete index data
 */
function buildIndex({ htmlDir, dtsFile, outputPath }) {
  console.log(`Building index...`)
  console.log(`  d.ts: ${dtsFile}`)
  console.log(`  HTML: ${htmlDir}`)

  // Read and parse d.ts
  const dtsContent = fs.readFileSync(dtsFile, 'utf8')
  const dtsClasses = parseDts(dtsContent)
  console.log(`  Found ${dtsClasses.size} classes in d.ts`)

  // Scan HTML files
  const htmlClasses = scanHtmlFiles(htmlDir)
  console.log(`  Found ${htmlClasses.size} HTML files`)

  // Merge data
  const allClasses = new Map()

  // First, add all d.ts classes
  for (const [name, data] of dtsClasses) {
    allClasses.set(name, {
      ...data,
      htmlInfo: htmlClasses.get(name) || null
    })
  }

  // Then, add HTML-only classes (plugins, etc.)
  for (const [name, data] of htmlClasses) {
    if (!allClasses.has(name)) {
      allClasses.set(name, {
        name,
        type: 'class',
        extends: null,
        methods: [],
        properties: [],
        source: 'html',
        htmlInfo: data
      })
    } else {
      // Already exists in d.ts, just update htmlInfo
      const existing = allClasses.get(name)
      existing.htmlInfo = data
      // Preserve d.ts source, don't overwrite with 'html'
    }
  }

  // Build final index
  const classes = Array.from(allClasses.values())
  
  // Categorize classes
  const mainClasses = classes.filter(c => c.source === 'd.ts')
  const htmlOnlyClasses = classes.filter(c => c.source === 'html')

  // Group by first letter for navigation
  const byLetter = {}
  for (const cls of classes) {
    const letter = cls.name[0].toUpperCase()
    if (!byLetter[letter]) {
      byLetter[letter] = []
    }
    byLetter[letter].push({
      name: cls.name,
      type: cls.type,
      description: cls.htmlInfo?.description || null,
      source: cls.source
    })
  }

  // Sort each letter group
  for (const letter of Object.keys(byLetter)) {
    byLetter[letter].sort((a, b) => a.name.localeCompare(b.name))
  }

  // Build a per-class summary used by both the keyed `classes` map and the
  // `classList` array. Method bodies are truncated for d.ts-sourced classes
  // to keep the on-disk index size reasonable.
  function summarizeClass(c) {
    return {
      name: c.name,
      type: c.type,
      extends: c.extends,
      methodCount: c.methods.length,
      propertyCount: c.properties.length,
      description: c.htmlInfo?.description || null,
      signature: c.htmlInfo?.signature || null,
      hasExamples: c.htmlInfo?.hasExamples || false,
      source: c.source,
      methods: c.source === 'd.ts' ? c.methods.slice(0, METHOD_LIMIT_PER_CLASS) : []
    }
  }

  const classesByName = {}
  for (const c of classes) {
    classesByName[c.name] = summarizeClass(c)
  }

  const index = {
    generated: new Date().toISOString(),
    version: extractDtsVersion(dtsContent),
    stats: {
      totalClasses: classes.length,
      mainClasses: mainClasses.length,
      htmlOnlyClasses: htmlOnlyClasses.length
    },
    byLetter,
    // classes as object keyed by className for fast lookup
    classes: classesByName,
    // classList as array for backward compatibility
    classList: classes.map(summarizeClass)
  }

  // Write output
  fs.writeFileSync(outputPath, JSON.stringify(index, null, 2))
  console.log(`  Written: ${outputPath}`)
  console.log(`  Total: ${index.stats.totalClasses} classes (${index.stats.mainClasses} in d.ts, ${index.stats.htmlOnlyClasses} in HTML only)`)

  return index
}

module.exports = { buildIndex }

// CLI entry point
if (require.main === module) {
  const args = process.argv.slice(2)
  
  if (args.length < 3) {
    console.log('Usage: node indexer.js <htmlDir> <dtsFile> <outputPath>')
    console.log('Example: node indexer.js ../../*.html ../../references/mars3d.d.ts ./mars3d-index.json')
    process.exit(1)
  }

  const [htmlDir, dtsFile, outputPath] = args
  
  buildIndex({ htmlDir, dtsFile, outputPath })
}
