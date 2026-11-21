import { readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const ROOT = resolve(process.cwd())
const W = 1200
const H = 630
const PAD = 96
const DIVIDER = W * 0.65
const BOTTOM = H - PAD
const FG = '#f4f4f0'
const FG_2 = '#737373'
const RULE = 'rgba(255, 255, 255, 0.10)'

const geist = await readFile(join(ROOT, 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'))
const geistMono = await readFile(join(ROOT, 'node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2'))

const b64 = (buf) => Buffer.from(buf).toString('base64')

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <style>
      @font-face {
        font-family: 'Geist';
        src: url(data:font/woff2;base64,${b64(geist)}) format('woff2');
        font-weight: 400;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'Geist Mono';
        src: url(data:font/woff2;base64,${b64(geistMono)}) format('woff2');
        font-weight: 400;
        font-style: normal;
        font-display: block;
      }
    </style>
  </defs>

  <rect width="${W}" height="${H}" fill="#050505" />

  {/* Vertical hairline dividing the 65/35 editorial split. */}
  <line x1="${DIVIDER}" y1="${PAD}" x2="${DIVIDER}" y2="${BOTTOM}" stroke="${RULE}" stroke-width="1" vector-effect="non-scaling-stroke" />

  {/* Left column: masthead name + statement. */}
  <text x="${PAD}" y="136" font-family="Geist Mono" font-size="12" letter-spacing="0.3em" fill="${FG_2}">zakariyakhalid.com</text>

  <text x="${PAD}" y="256" font-family="Geist" font-size="104" fill="${FG}" letter-spacing="-0.02em">Zakariya</text>
  <text x="${PAD}" y="368" font-family="Geist" font-size="104" fill="${FG}" letter-spacing="-0.02em">Khalid</text>

  <line x1="${PAD}" y1="426" x2="${DIVIDER - 24}" y2="426" stroke="${RULE}" stroke-width="1" vector-effect="non-scaling-stroke" />

  <text x="${PAD}" y="458" font-family="Geist" font-size="22" fill="${FG}" letter-spacing="0.01em">I build fast interfaces,</text>
  <text x="${PAD}" y="490" font-family="Geist" font-size="22" fill="${FG}" letter-spacing="0.01em">full-stack web apps and</text>
  <text x="${PAD}" y="522" font-family="Geist" font-size="22" fill="${FG}" letter-spacing="0.01em">self-hosted infrastructure.</text>

  {/* Right column: bottom-aligned practice lines. */}
  <text x="${DIVIDER + 24}" y="478" font-family="Geist" font-size="17" fill="${FG}">Head of Software,</text>
  <text x="${DIVIDER + 24}" y="504" font-family="Geist" font-size="17" fill="${FG}">Orca Systems.</text>
  <text x="${DIVIDER + 24}" y="530" font-family="Geist" font-size="17" fill="${FG_2}">Based in the United Kingdom.</text>
</svg>
`.trim()

await sharp(Buffer.from(svg)).png().toFile(join(ROOT, 'public', 'og.png'))
console.log('wrote public/og.png')
