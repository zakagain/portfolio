/**
 * Copies the social preview card into `public/og.png`.
 *
 * The card is designed outside the repo (Affinity) and exported at 1200×630.
 * The old script drew the card in SVG; it now only validates and copies the
 * export so it can never overwrite it with a stale design.
 *
 * Usage: npm run generate-og -- [path/to/og-image.png]
 * Default source: ~/Documents/Affinity/og-image.png
 */
import { copyFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const W = 1200
const H = 630

const ROOT = resolve(process.cwd())
const SOURCE = process.argv[2]
  ? resolve(process.argv[2])
  : join(homedir(), 'Documents', 'Affinity', 'og-image.png')
const TARGET = join(ROOT, 'public', 'og.png')

let meta
try {
  meta = await sharp(SOURCE).metadata()
} catch {
  console.error(`Cannot read a PNG at ${SOURCE}`)
  process.exit(1)
}

if (meta.format !== 'png') {
  console.error(`Expected a PNG, got ${meta.format} at ${SOURCE}`)
  process.exit(1)
}

if (meta.width !== W || meta.height !== H) {
  console.error(`Expected ${W}×${H}, got ${meta.width}×${meta.height} at ${SOURCE}`)
  process.exit(1)
}

await copyFile(SOURCE, TARGET)
console.log(`copied ${SOURCE} -> public/og.png (${W}×${H})`)
