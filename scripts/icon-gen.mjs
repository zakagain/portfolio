/**
 * Generates the favicon set from public/favicon.svg (single source of truth):
 *   16 / 32 / 48 px  → PNGs, also folded into public/favicon.ico (PNG-in-ICO)
 *   96 px            → PNG (desktop / high-DPI browser tabs)
 *   180 px           → apple-touch-icon
 *   192 / 512 px     → manifest icons (purpose "any")
 *   512 px           → maskable icon (glyph inset to the 80% safe zone)
 * Run with: node scripts/icon-gen.mjs
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const ROOT = resolve(process.cwd())
const PUBLIC = join(ROOT, 'public')
const ICONS = join(PUBLIC, 'icons')
const SOURCE = join(PUBLIC, 'favicon.svg')

/** Background drawn behind the glyph on the maskable variant: the tile colour
 *  from the SVG itself, full-bleed so Android's adaptive mask can crop. */
const TILE = '#222222'
const MASKABLE_SAFE_ZONE = 0.8

const svg = await readFile(SOURCE)

const render = (size) =>
  sharp(svg, { density: 300 }).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()

// 1. Straight resizes.
const sizes = [16, 32, 48, 96, 180, 192, 512]
const rendered = Object.fromEntries(await Promise.all(sizes.map(async (s) => [s, await render(s)])))

await mkdir(ICONS, { recursive: true })

await writeFile(join(ICONS, 'favicon-96.png'), rendered[96])
await writeFile(join(PUBLIC, 'apple-touch-icon.png'), rendered[180])
await writeFile(join(ICONS, 'icon-192.png'), rendered[192])
await writeFile(join(ICONS, 'icon-512.png'), rendered[512])

// 2. Maskable: scale the glyph into the safe zone over an opaque tile.
const inner = Math.round(512 * MASKABLE_SAFE_ZONE)
const maskableGlyph = await render(inner)
const maskable = await sharp({
  create: { width: 512, height: 512, channels: 4, background: TILE },
})
  .composite([{ input: maskableGlyph, gravity: 'center' }])
  .png()
  .toBuffer()
await writeFile(join(ICONS, 'maskable-512.png'), maskable)

// 3. favicon.ico: ICONDIR + entries pointing at the PNG payloads.
//    (PNG-in-ICO is valid since Vista and avoids any new dependencies.)
const icoSizes = [16, 32, 48]
const ICONDIR_SIZE = 6 + 16 * icoSizes.length
let offset = ICONDIR_SIZE
const entries = icoSizes.map((size) => {
  const entry = { size, png: rendered[size], offset }
  offset += rendered[size].length
  return entry
})

const ico = Buffer.alloc(offset)
ico.writeUInt16LE(0, 0) // reserved
ico.writeUInt16LE(1, 2) // type: icon
ico.writeUInt16LE(icoSizes.length, 4)

entries.forEach(({ size, png, offset: imgOffset }, i) => {
  const o = 6 + i * 16
  ico.writeUInt8(size, o) // width (≤255)
  ico.writeUInt8(size, o + 1) // height
  ico.writeUInt8(0, o + 2) // palette
  ico.writeUInt8(0, o + 3) // reserved
  ico.writeUInt16LE(1, o + 4) // colour planes
  ico.writeUInt16LE(32, o + 6) // bits per pixel
  ico.writeUInt32LE(png.length, o + 8) // payload size
  ico.writeUInt32LE(imgOffset, o + 12) // payload offset
  png.copy(ico, imgOffset)
})

await writeFile(join(PUBLIC, 'favicon.ico'), ico)

console.log('favicon set generated:', [
  'favicon.ico (16/32/48)',
  'icons/favicon-96.png',
  'apple-touch-icon.png (180)',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
].join(', '))
