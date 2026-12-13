import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { join, resolve } from 'node:path'

const ROOT = resolve(process.cwd())
const DIST = join(ROOT, 'dist')
const SSR = join(ROOT, 'dist-ssr')

// Route metadata lives in src/seo.ts and is re-exported by entry-server, so
// titles, descriptions, canonicals and JSON-LD have one source of truth.
const { render, ROUTE_PATHS, getPageMeta, getPageStructuredData } = await import(
  pathToFileURL(join(SSR, 'entry-server.js')).href
)

const template = await readFile(join(DIST, 'index.html'), 'utf8')

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** JSON-LD is inlined in a script tag, so `<` must not close it early. */
function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** Replaces the route's JSON-LD script, keeping the tag's indentation. */
function withPageSchema(html, data) {
  return html.replace(
    /(<script type="application\/ld\+json" id="page-schema">)[\s\S]*?(<\/script>)/,
    (_match, open, close) => `${open}\n      ${jsonLd(data)}\n    ${close}`,
  )
}

for (const path of ROUTE_PATHS) {
  const html = render(path)
  const meta = getPageMeta(path)

  let out = template

  // Inject rendered app into #root
  out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`)

  // Title and description
  out = out.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(meta.title)}</title>`)
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
  )

  // Canonical + og:url
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/s,
    `<link rel="canonical" href="${meta.canonical}" />`,
  )
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/s,
    `<meta property="og:url" content="${meta.canonical}" />`,
  )

  // og:title / og:description
  out = out.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/s,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
  )
  out = out.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/s,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
  )

  // twitter
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/s,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
  )
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/s,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
  )

  // Per-page structured data (WebPage / CollectionPage / ProfilePage / ContactPage)
  out = withPageSchema(out, getPageStructuredData(path))

  // Write file
  if (path === '/') {
    await writeFile(join(DIST, 'index.html'), out)
  } else {
    const dir = join(DIST, path)
    if (!existsSync(dir)) await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'index.html'), out)
  }
  console.log('prerendered', path)
}

// Render a real 404 page: noindex, no canonical, no og:url, no JSON-LD for a
// page that does not exist. Cloudflare Pages serves this file with a 404
// status for unknown paths instead of a soft-404.
const notFoundHtml = render('/404')
let out404 = template.replace('<div id="root"></div>', `<div id="root">${notFoundHtml}</div>`)
out404 = out404.replace(/<title>.*?<\/title>/s, '<title>Page not found — Zakariya Khalid</title>')
out404 = out404.replace(
  /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
  '<meta name="description" content="The requested page could not be found on zakariyakhalid.com." />',
)
out404 = out404.replace(
  /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
  '<meta name="robots" content="noindex, follow" />',
)
out404 = out404.replace(/(<script type="application\/ld\+json" id="page-schema">)[\s\S]*?<\/script>\s*/, '')
out404 = out404.replace(/<link rel="canonical" href="[^"]*"\s*\/>\s*/, '')
out404 = out404.replace(/<meta property="og:url" content="[^"]*"\s*\/>\s*/, '')
out404 = out404.replace(/<meta property="og:title" content="[^"]*"\s*\/>\s*/, '')
out404 = out404.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>\s*/, '')
out404 = out404.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>\s*/, '')
await writeFile(join(DIST, '404.html'), out404)
console.log('prerendered /404')

// <lastmod> is deliberately omitted: this site only changes when it ships, and
// dating every URL to the build date would be a false freshness signal.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTE_PATHS.map((path) => `  <url>\n    <loc>${getPageMeta(path).canonical}</loc>\n  </url>`).join('\n')}
</urlset>
`

await writeFile(join(DIST, 'sitemap.xml'), sitemap)
console.log('generated sitemap.xml')

// Vite copies the whole `public/` folder, including the `public/tokens`
// submodule's own `.git` pointer and `.gitignore`. Neither is part of the
// dashboard, so keep them out of the deployed site.
for (const name of ['.git', '.gitignore']) {
  await rm(join(DIST, 'tokens', name), { force: true, recursive: true })
}
console.log('cleaned dist/tokens')

console.log('done')
