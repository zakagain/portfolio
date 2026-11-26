import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { join, resolve } from 'node:path'

const ROOT = resolve(process.cwd())
const DIST = join(ROOT, 'dist')
const SSR = join(ROOT, 'dist-ssr')

const SITE_URL = 'https://zakariyakhalid.com'
const SITE_NAME = 'Zakariya Khalid'
const DEFAULT_DESCRIPTION =
  'Portfolio of Zakariya Khalid, a UK-based independent design engineer and Head of Software at Orca Systems.'

const ROUTES = [
  { path: '/', title: null, description: DEFAULT_DESCRIPTION },
  { path: '/work', title: 'Work', description: 'Selected projects by Zakariya Khalid — web apps, tools, and experiments.' },
  { path: '/capabilities', title: 'Capabilities', description: 'What Zakariya Khalid does: independent design engineering, full-stack web apps and self-hosted infrastructure.' },
  { path: '/contact', title: 'Contact', description: 'Get in touch with Zakariya Khalid.' },
  { path: '/privacy', title: 'Privacy', description: 'What this site collects, why it collects it, and how to turn analytics off.' },
]

const { render } = await import(pathToFileURL(join(SSR, 'entry-server.js')).href)

const template = await readFile(join(DIST, 'index.html'), 'utf8')

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

for (const route of ROUTES) {
  const html = render(route.path)
  const pageTitle = route.title ? `${route.title} — ${SITE_NAME}` : `${SITE_NAME} — Design Engineer // Independent Developer`
  // Note: role comes from portfolio; hardcoded to match profile.role
  const pageDesc = route.description

  let out = template

  // Inject rendered app into #root
  out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`)

  // Title
  out = out.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(pageTitle)}</title>`)

  // meta description
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="description" content="${escapeHtml(pageDesc)}" />`,
  )

  // canonical + og:url (trailing slash matches the served URL; Cloudflare Pages
  // 308s /work to /work/, so canonicals must use the trailing-slash form)
  const canonicalUrl = `${SITE_URL}${route.path === '/' ? '/' : route.path + '/'}`
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/s,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  )
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/s,
    `<meta property="og:url" content="${canonicalUrl}" />`,
  )

  // og:title / og:description
  out = out.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/s,
    `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`,
  )
  out = out.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/s,
    `<meta property="og:description" content="${escapeHtml(pageDesc)}" />`,
  )

  // twitter
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/s,
    `<meta name="twitter:title" content="${escapeHtml(pageTitle)}" />`,
  )
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/s,
    `<meta name="twitter:description" content="${escapeHtml(pageDesc)}" />`,
  )

  // Write file
  if (route.path === '/') {
    await writeFile(join(DIST, 'index.html'), out)
  } else {
    const dir = join(DIST, route.path.replace(/^\//, ''))
    if (!existsSync(dir)) await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'index.html'), out)
  }
  console.log('prerendered', route.path)
}

// Render a real 404 page: noindex, no canonical, no og:url, no twitter cards.
// Cloudflare Pages serves this file with a 404 status for unknown paths instead
// of a soft-404. The robots meta tag is inserted after the description tag.
const notFoundHtml = render('/404')
let out404 = template.replace('<div id="root"></div>', `<div id="root">${notFoundHtml}</div>`)
out404 = out404.replace(/<title>.*?<\/title>/s, '<title>Page not found — Zakariya Khalid</title>')
out404 = out404.replace(
  /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
  '<meta name="description" content="The requested page could not be found on zakariyakhalid.com." />\n    <meta name="robots" content="noindex, follow" />',
)
out404 = out404.replace(/<link rel="canonical" href="[^"]*"\s*\/>/s, '')
out404 = out404.replace(/<meta property="og:url" content="[^"]*"\s*\/>/s, '')
out404 = out404.replace(/<meta property="og:title" content="[^"]*"\s*\/>/s, '')
out404 = out404.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/s, '')
out404 = out404.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/s, '')
await writeFile(join(DIST, '404.html'), out404)
console.log('prerendered /404')

// <lastmod> is deliberately omitted: this site only changes when it ships, and
// dating every URL to the build date would be a false freshness signal.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((route) => `  <url>
    <loc>${SITE_URL}${route.path === '/' ? '/' : route.path + '/'}</loc>
  </url>`).join('\n')}
</urlset>
`

await writeFile(join(DIST, 'sitemap.xml'), sitemap)
console.log('generated sitemap.xml')

console.log('done')
