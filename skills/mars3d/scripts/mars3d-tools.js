/**
 * mars3d-tools.js - CLI entry for Mars3D Skill tools
 * 
 * Usage:
 *   node scripts/mars3d-tools.js <command> [args]
 * 
 * Commands:
 *   build              Build index from d.ts and HTML
 *   query <className>  Query class information
 *   parse <file.html>  Parse HTML file
 *   resolve <query>    Resolve class name
 *   search <keyword>   Search by keyword
 *   verify             Verify d.ts and HTML consistency
 *   dump-hierarchy     Dump class hierarchy to markdown
 * 
 * Examples:
 *   node scripts/mars3d-tools.js --help
 *   node scripts/mars3d-tools.js query Map
 *   node scripts/mars3d-tools.js parse ../../Map.html
 */

const path = require('path')
const fs = require('fs')

// Resolve paths relative to this script location
const SCRIPT_DIR = path.resolve(__dirname)
const SKILL_ROOT = path.resolve(SCRIPT_DIR, '..')
const REFERENCES_DIR = path.resolve(SKILL_ROOT, 'references')
const ASSETS_DOCS_DIR = path.resolve(SKILL_ROOT, 'assets', 'docs')
const EXAMPLES_DIR = path.resolve(SKILL_ROOT, 'assets', 'examples')
const EXAMPLES_INDEX_PATH = path.resolve(EXAMPLES_DIR, 'index.md')
const INDEX_PATH = path.resolve(REFERENCES_DIR, 'mars3d-index.json')

// Load lib modules once. Throws at startup if any is missing.
const parser = require(path.join(SCRIPT_DIR, 'lib', 'parser.js'))
const indexer = require(path.join(SCRIPT_DIR, 'lib', 'indexer.js'))
const resolver = require(path.join(SCRIPT_DIR, 'lib', 'resolver.js'))

// CLI subcommands
const COMMANDS = ['build', 'query', 'parse', 'resolve', 'search', 'verify', 'dump-hierarchy', 'find-example']

/**
 * Print help text
 */
function printHelp() {
  console.log(`
mars3d-tools.js - Mars3D Skill CLI tools

Usage: node scripts/mars3d-tools.js <command> [args]

Commands:
  build                  Build index from d.ts and HTML files
  query <className>       Query class information by name
  parse <file.html>       Parse a single HTML documentation file
  resolve <query>         Resolve partial/fuzzy class name to canonical name
  search <keyword>        Search classes by keyword
  verify                  Verify d.ts and HTML count consistency
  dump-hierarchy [file]   Dump class hierarchy to markdown (stdout or file)
  find-example <keyword> [limit]  Search the examples catalog by keyword (default limit 10)

Options:
  --help, -h              Show this help message
  --version, -v           Show version

Examples:
  node scripts/mars3d-tools.js --help
  node scripts/mars3d-tools.js query Map
  node scripts/mars3d-tools.js parse ../../Map.html
  node scripts/mars3d-tools.js search polyline
  node scripts/mars3d-tools.js dump-hierarchy > hierarchy.md
`)
}

/**
 * Load index if it exists
 */
function loadIndex() {
  if (!fs.existsSync(INDEX_PATH)) {
    throw new Error(`Index not found at ${INDEX_PATH}. Run 'build' command first.`)
  }
  return JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'))
}

/**
 * Build command - generates mars3d-index.json
 */
async function cmdBuild() {
  try {
    console.log('Building index...')
    console.log(`  dts: ${path.join(REFERENCES_DIR, 'mars3d.d.ts')}`)
    console.log(`  html: ${ASSETS_DOCS_DIR}`)
    console.log(`  output: ${INDEX_PATH}`)

    await indexer.buildIndex({
      htmlDir: ASSETS_DOCS_DIR,
      dtsFile: path.join(REFERENCES_DIR, 'mars3d.d.ts'),
      outputPath: INDEX_PATH
    })

    console.log('Index built successfully.')
  } catch (err) {
    throw new Error(`Build failed: ${err.message}`)
  }
}

/**
 * Query command - query class information
 */
async function cmdQuery(args) {
  if (!args[0]) {
    throw new Error('Query requires a class name argument. Usage: query <className>')
  }

  try {
    const index = loadIndex()
    const result = resolver.resolveClassName(args[0], index)

    if (!result) {
      throw new Error(`Class not found: ${args[0]}`)
    }

    console.log(JSON.stringify(result, null, 2))
  } catch (err) {
    throw new Error(`Query failed: ${err.message}`)
  }
}

/**
 * Parse command - parse HTML file
 */
async function cmdParse(args) {
  if (!args[0]) {
    throw new Error('Parse requires a file path argument. Usage: parse <file.html>')
  }

  try {
    const filePath = path.resolve(args[0])

    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`)
    }

    const result = parser.parseHtmlFile(filePath)

    if (!result) {
      throw new Error(`Failed to parse: ${filePath}`)
    }

    console.log(JSON.stringify(result, null, 2))
  } catch (err) {
    throw new Error(`Parse failed: ${err.message}`)
  }
}

/**
 * Resolve command - resolve class name
 */
async function cmdResolve(args) {
  if (!args[0]) {
    throw new Error('Resolve requires a query argument. Usage: resolve <query>')
  }

  try {
    const index = loadIndex()
    const result = resolver.resolveClassName(args[0], index)

    if (!result) {
      console.log('No match found.')
      process.exit(1)
    }

    console.log(JSON.stringify(result, null, 2))
  } catch (err) {
    throw new Error(`Resolve failed: ${err.message}`)
  }
}

/**
 * Search command - fuzzy search by keyword
 */
async function cmdSearch(args) {
  if (!args[0]) {
    throw new Error('Search requires a keyword argument. Usage: search <keyword>')
  }

  try {
    const index = loadIndex()
    // resolver.fuzzySearch accepts the full mars3d-index.json and flattens byLetter internally
    const results = resolver.fuzzySearch(args[0], index)

    console.log(JSON.stringify(results, null, 2))
  } catch (err) {
    throw new Error(`Search failed: ${err.message}`)
  }
}

/**
 * Verify command - verify consistency
 */
async function cmdVerify() {
  try {
    const index = loadIndex()
    
    // Count HTML files in assets/docs
    let htmlCount = 0
    if (fs.existsSync(ASSETS_DOCS_DIR)) {
      htmlCount = fs.readdirSync(ASSETS_DOCS_DIR).filter(f => f.endsWith('.html')).length
    }
    
    const indexClassCount = Object.keys(index.classes || {}).length
    
    console.log('Verification Results:')
    console.log(`  Index classes: ${indexClassCount}`)
    console.log(`  HTML files in assets/docs: ${htmlCount}`)
    console.log(`  Match: ${indexClassCount === htmlCount ? 'YES' : 'NO'}`)
    
    if (indexClassCount !== htmlCount) {
      console.log(`  WARNING: Class count mismatch (index: ${indexClassCount}, html: ${htmlCount})`)
    }
    
    // Verify d.ts exists
    const dtsPath = path.join(REFERENCES_DIR, 'mars3d.d.ts')
    if (fs.existsSync(dtsPath)) {
      const dtsSize = fs.statSync(dtsPath).size
      console.log(`  d.ts size: ${dtsSize} bytes`)
    } else {
      console.log(`  WARNING: d.ts not found at ${dtsPath}`)
    }
    
  } catch (err) {
    throw new Error(`Verify failed: ${err.message}`)
  }
}

/**
 * Dump hierarchy command - output class hierarchy as markdown
 */
async function cmdDumpHierarchy(args) {
  try {
    const index = loadIndex()
    
    let output = '# Mars3D Class Hierarchy\n\n'
    output += `Generated from mars3d-index.json\n\n`
    
    // Build hierarchy tree
    const classes = index.classes || {}
    const roots = []
    const children = {}
    
    for (const [name, data] of Object.entries(classes)) {
      const parent = data.extends || null
      if (!parent || !classes[parent]) {
        roots.push(name)
      } else {
        if (!children[parent]) children[parent] = []
        children[parent].push(name)
      }
    }
    
    // Sort roots and children
    roots.sort()
    for (const parent of Object.keys(children)) {
      children[parent].sort()
    }
    
    // Print tree
    function printTree(name, indent = 0) {
      output += '  '.repeat(indent) + `- **${name}**`
      if (classes[name] && classes[name].description) {
        output += `: ${classes[name].description.substring(0, 80)}...`
      }
      output += '\n'
      
      if (children[name]) {
        for (const child of children[name]) {
          printTree(child, indent + 1)
        }
      }
    }
    
    for (const root of roots) {
      printTree(root)
      output += '\n'
    }
    
    // Output to file or stdout
    if (args[0]) {
      const outputPath = path.resolve(args[0])
      fs.writeFileSync(outputPath, output)
      console.log(`Hierarchy written to ${outputPath}`)
    } else {
      console.log(output)
    }
    
  } catch (err) {
    throw new Error(`Dump hierarchy failed: ${err.message}`)
  }
}

/**
 * Parse the examples index.md into a list of { title, fileName, section, subsection, path }.
 * 
 * The index uses this structure:
 *   ### Section         (level-3 top-level, e.g. "### 快速开始")
 *     - **Subsection**  (bolded bullet, e.g. "- **创建三维场景**")
 *       > Description
 *         - [Title](./name.md)  (link entries)
 * 
 * We treat any `##` or `###` header as a "section" (some indexes use level 2,
 * others use level 3 — accept both). Bold-bullet items (`- **...**`) are the
 * subsection. Link bullets (`- [Title](./x.md)`) become entries.
 */
function parseExamplesIndex(indexPath) {
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Examples index not found at ${indexPath}`)
  }
  const content = fs.readFileSync(indexPath, 'utf8')
  const lines = content.split(/\r?\n/)

  const entries = []
  let section = ''
  let subsection = ''

  // Match "- [Title](./path.md)" — capture title and path
  const linkRe = /^\s*-\s*\[([^\]]+)\]\(\.\/([^)]+)\)\s*$/
  // Match bolded bullet subsection "- **Foo**"
  const subsecRe = /^\s*-\s+\*\*(.+?)\*\*\s*$/
  // Match level-2 or level-3 markdown header "## Foo" / "### Foo"
  const headerRe = /^#{2,3}\s+(.+?)\s*$/

  for (const line of lines) {
    const h = line.match(headerRe)
    if (h) {
      section = h[1].trim()
      subsection = ''
      continue
    }
    const s = line.match(subsecRe)
    if (s) {
      subsection = s[1].trim()
      continue
    }
    const m = line.match(linkRe)
    if (m) {
      const title = m[1].trim()
      const fileName = m[2].trim()
      entries.push({
        title,
        fileName,
        section,
        subsection,
        path: path.join(EXAMPLES_DIR, fileName)
      })
    }
  }
  return entries
}

/**
 * Read a single example file and extract the mainPath + hasPannel metadata.
 * 
 * The example file structure is:
 *   # Title
 *   > **分类路径**: 快速开始 > 创建三维场景
 *   > **Main 路径**: `map/create/options`
 *   > **缩略图**: ...
 *   ## 元数据
 *   | 字段 | 值 |
 *   | hasPannel | ✅ 是 |
 *   ...
 * 
 * The `Main 路径` lives in the top blockquote; `hasPannel` lives in the
 * `## 元数据` table. We scan the first 30 lines to catch both forms.
 */
function readExampleMetadata(examplePath) {
  if (!fs.existsSync(examplePath)) {
    return { mainPath: null, hasPannel: null }
  }
  try {
    const content = fs.readFileSync(examplePath, 'utf8')
    const lines = content.split(/\r?\n/).slice(0, 50)
    let mainPath = null
    let hasPannel = null
    for (const line of lines) {
      // Blockquote form: "> **Main 路径**: `map/create/options`"
      const blockMain = line.match(/^>\s+\*\*(Main\s*路径|mainPath)\*\*[::]\s*`?([^`\n]+?)`?\s*$/)
      if (blockMain) {
        mainPath = blockMain[2].trim()
      }
      // Table form inside ## 元数据: "| Main 路径 | `map/create/options` |"
      const tableMain = line.match(/^\|\s*(Main\s*路径|mainPath)\s*\|\s*`?([^`|]+?)`?\s*\|/)
      if (tableMain && mainPath === null) {
        mainPath = tableMain[2].trim()
      }
      // Table form: "| hasPannel | ✅ 是 |" or "| hasPannel | 否 |"
      const pannelRow = line.match(/^\|\s*(hasPannel)\s*\|\s*(.+?)\s*\|/)
      if (pannelRow) {
        hasPannel = /是|true|yes|✅/i.test(pannelRow[2])
      }
    }
    return { mainPath, hasPannel }
  } catch (err) {
    return { mainPath: null, hasPannel: null }
  }
}

/**
 * Find-example command - keyword search over the examples catalog
 */
async function cmdFindExample(args) {
  if (!args[0]) {
    throw new Error('find-example requires a keyword argument. Usage: find-example <keyword> [limit]')
  }

  const keyword = args[0].toLowerCase()
  const limit = args[1] ? parseInt(args[1], 10) : 10
  if (Number.isNaN(limit) || limit <= 0) {
    throw new Error(`Invalid limit: ${args[1]}. Must be a positive integer.`)
  }

  try {
    const entries = parseExamplesIndex(EXAMPLES_INDEX_PATH)
    if (entries.length === 0) {
      console.log('[]')
      return
    }

    // Score each entry by keyword match in title / fileName / section / subsection.
    // Higher score = better match. We do substring (case-insensitive) matching.
    const scored = []
    for (const entry of entries) {
      const haystack = [
        entry.title,
        entry.fileName,
        entry.section,
        entry.subsection
      ].join(' ').toLowerCase()

      if (!haystack.includes(keyword)) {
        continue
      }

      // Weighted score: title match > filename match > section > subsection
      let score = 0
      if (entry.title.toLowerCase().includes(keyword)) score += 4
      if (entry.fileName.toLowerCase().includes(keyword)) score += 3
      if (entry.section.toLowerCase().includes(keyword)) score += 2
      if (entry.subsection && entry.subsection.toLowerCase().includes(keyword)) score += 1

      scored.push({ entry, score })
    }

    // Sort by score desc, then by section/subsection for stable order
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return a.entry.title.localeCompare(b.entry.title, 'zh-Hans-CN')
    })

    const top = scored.slice(0, limit)
    const results = top.map(({ entry }) => {
      const meta = readExampleMetadata(entry.path)
      return {
        title: entry.title,
        category: entry.subsection
          ? `${entry.section} > ${entry.subsection}`
          : entry.section,
        fileName: entry.fileName,
        path: entry.path,
        mainPath: meta.mainPath,
        hasPannel: meta.hasPannel
      }
    })

    console.log(JSON.stringify(results, null, 2))
  } catch (err) {
    throw new Error(`find-example failed: ${err.message}`)
  }
}

/**
 * Main CLI router
 */
async function main() {
  const [, , cmd, ...args] = process.argv
  
  // Handle help flags
  if (cmd === '--help' || cmd === '-h' || !cmd) {
    printHelp()
    return
  }
  
  if (cmd === '--version' || cmd === '-v') {
    console.log('mars3d-tools.js v1.0.0')
    return
  }
  
  // Route command
  try {
    switch (cmd) {
      case 'build':
        await cmdBuild()
        break
        
      case 'query':
        await cmdQuery(args)
        break
        
      case 'parse':
        await cmdParse(args)
        break
        
      case 'resolve':
        await cmdResolve(args)
        break
        
      case 'search':
        await cmdSearch(args)
        break
        
      case 'verify':
        await cmdVerify()
        break
        
      case 'dump-hierarchy':
        await cmdDumpHierarchy(args)
        break

      case 'find-example':
        await cmdFindExample(args)
        break

      default:
        throw new Error(`Unknown command: ${cmd}. Run --help for usage.`)
    }
  } catch (err) {
    console.error(`ERROR: ${err.message}`)
    process.exit(1)
  }
}

// Export for programmatic use
module.exports = {
  cmdBuild,
  cmdQuery,
  cmdParse,
  cmdResolve,
  cmdSearch,
  cmdVerify,
  cmdDumpHierarchy,
  cmdFindExample
}

// Run if executed directly
if (require.main === module) {
  main()
}
