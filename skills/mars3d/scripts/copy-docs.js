/**
 * copy-docs.js - Copy HTML documentation files to assets/docs/
 * Skips: files starting with '-'
 * Shows progress every 50 files
 * Verifies hash match after copy
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Resolve paths relative to project root (project → skills → mars3d → scripts)
const PROJECT_ROOT = path.resolve(__dirname, '..', '..', '..');
const SOURCE_DIR = PROJECT_ROOT;
const TARGET_DIR = path.resolve(__dirname, '..', 'assets', 'docs');

// Ensure target directory exists
if (!fs.existsSync(TARGET_DIR)) {
  fs.mkdirSync(TARGET_DIR, { recursive: true });
  console.log(`Created target directory: ${TARGET_DIR}`);
}

// Get all HTML files from source
// Per T6 spec: skip files starting with '-' (search results),
// global.html (重复) and index.html (首页)
const EXCLUDED_HTML = new Set(['global.html', 'index.html']);
const files = fs.readdirSync(SOURCE_DIR).filter(name => {
  return name.endsWith('.html') 
    && !name.startsWith('-')
    && !EXCLUDED_HTML.has(name);
});

console.log(`Found ${files.length} HTML files to copy`);

// Copy files with progress
let copied = 0;
let hashMismatch = 0;
const startTime = Date.now();

files.forEach((file, idx) => {
  const src = path.join(SOURCE_DIR, file);
  const dst = path.join(TARGET_DIR, file);

  // Read source and write to target
  const data = fs.readFileSync(src);
  fs.writeFileSync(dst, data);

  // Verify hash match
  const srcHash = crypto.createHash('sha256').update(data).digest('hex');
  const dstData = fs.readFileSync(dst);
  const dstHash = crypto.createHash('sha256').update(dstData).digest('hex');

  if (srcHash !== dstHash) {
    hashMismatch++;
    console.error(`HASH MISMATCH: ${file}`);
  }

  copied++;

  if (copied % 50 === 0) {
    console.log(`Progress: ${copied}/${files.length} files copied`);
  }
});

const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);

// Save evidence files
const evidenceDir = path.resolve(__dirname, '..', '..', '..', '.sisyphus', 'evidence');
if (!fs.existsSync(evidenceDir)) {
  fs.mkdirSync(evidenceDir, { recursive: true });
}

fs.writeFileSync(
  path.join(evidenceDir, 'task-6-count.txt'),
  `${copied}\n`,
  'utf8'
);

fs.writeFileSync(
  path.join(evidenceDir, 'task-6-hash.txt'),
  `Files copied: ${copied}\nHash mismatches: ${hashMismatch}\nTime: ${elapsed}s\n`,
  'utf8'
);

console.log(`\nDone! Copied ${copied} files in ${elapsed}s`);
console.log(`Hash mismatches: ${hashMismatch}`);

if (hashMismatch > 0) {
  process.exit(1);
}