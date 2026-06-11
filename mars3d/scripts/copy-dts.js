/**
 * Copy mars3d.d.ts from lib/mars3d/ to references/
 * One-shot build step. Idempotent: re-running produces the same result.
 */
const fs = require('fs')
const path = require('path')

const SRC = path.resolve(__dirname, '../../../lib/mars3d/mars3d.d.ts')
const DEST = path.resolve(__dirname, '../references/mars3d.d.ts')

function copyDts() {
  if (!fs.existsSync(SRC)) {
    console.error(`Source not found: ${SRC}`)
    process.exit(1)
  }
  fs.mkdirSync(path.dirname(DEST), { recursive: true })
  fs.copyFileSync(SRC, DEST)
  console.log(`Copied: ${SRC} -> ${DEST}`)
}

copyDts()
