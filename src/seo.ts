import { profile, projects } from './data/portfolio'

/**
 * The single source of truth for URLs, titles, descriptions and JSON-LD.
 *
 * `scripts/prerender.mjs` imports these helpers through `entry-server.tsx`, so
 * the static HTML in `dist/` and the client-side `usePageMeta` hook can never
 * drift apart (the old setup duplicated every description in two files).
 *
 * Canonical form: apex host, HTTPS, trailing slash on every interior path.
 * Cloudflare Pages answers `/work` with a 308 to `/work/`, so internal links,
 * canonicals and sitemap entries all use the slash form to avoid the hop.
 */

export const SITE_URL = 'https://zakariyakhalid.com'
export const SITE_NAME = profile.name

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`
const OG_IMAGE = `${SITE_URL}/og.png`

export const DEFAULT_DESCRIPTION =
  'Portfolio of Zakariya Khalid, a UK-based design engineer and Head of Software at Orca Systems — fast interfaces, full-stack web apps and self-hosted infrastructure.'

/** Robots directive for indexable pages. Large previews help rich results. */
export const INDEXABLE_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

export type PageMeta = {
  title: string
  description: string
}

/** Every route in the sitemap, in canonical (trailing-slash) form. */
export const ROUTE_PATHS = ['/', '/work/', '/capabilities/', '/contact/', '/privacy/'] as const

const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: `${SITE_NAME} — ${profile.role}`,
    description: DEFAULT_DESCRIPTION,
  },
  '/work/': {
    title: `Work — Selected Projects by ${SITE_NAME}`,
    description:
      'Selected projects by Zakariya Khalid — web apps, command-line tools and self-hosted experiments, with links to each live site and its source.',
  },
  '/capabilities/': {
    title: `Capabilities — Design Engineering by ${SITE_NAME}`,
    description:
      'How Zakariya Khalid works as an independent design engineer: full-stack web apps, interface design and self-hosted infrastructure, plus toolkit and experience.',
  },
  '/contact/': {
    title: `Contact — ${SITE_NAME}`,
    description:
      'Email Zakariya Khalid about design engineering work, web projects or anything else worth a conversation.',
  },
  '/privacy/': {
    title: `Privacy — ${SITE_NAME}`,
    description:
      'What zakariyakhalid.com collects (aggregate analytics only), how long Cloudflare keeps it, and how to turn analytics off.',
  },
}

/** Normalises any route into its canonical, trailing-slashed form. */
export function normalizePath(path: string): string {
  if (path === '/' || path === '') return '/'
  return `${path.replace(/\/+$/, '')}/`
}

/** Title, description and absolute canonical URL for a route. */
export function getPageMeta(path: string): PageMeta & { path: string; canonical: string } {
  const key = normalizePath(path)
  const meta = PAGE_META[key] ?? PAGE_META['/']
  return {
    ...meta,
    path: key,
    canonical: key === '/' ? `${SITE_URL}/` : `${SITE_URL}${key}`,
  }
}

/**
 * JSON-LD for one route. Everything here restates content that is visible on
 * the page — no ratings, awards, employers or profiles that are not already in
 * `src/data/portfolio.ts`.
 */
export function getPageStructuredData(path: string): Record<string, unknown> {
  const { path: key, canonical, title, description } = getPageMeta(path)

  const page: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    inLanguage: 'en-GB',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE,
      width: 1200,
      height: 630,
    },
  }

  if (key === '/work/') {
    const ordered = [...projects].sort(
      (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
    )

    const itemListElement = ordered.map((project, index) => {
      const live = project.links.find((link) => link.label === 'Live site')
      const source = project.links.find((link) => link.label === 'Source')

      // Projects hosted on this site store a site-relative href; schema.org
      // wants absolute URLs, so resolve those against the site origin.
      const absolute = (href: string) =>
        href.startsWith('/') ? `${SITE_URL}${href}` : href

      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          ...(project.summary ? { description: project.summary } : {}),
          ...(live ? { url: absolute(live.href) } : {}),
          ...(source ? { codeRepository: absolute(source.href) } : {}),
          ...(project.tech.length > 0 ? { keywords: project.tech.join(', ') } : {}),
          creator: { '@id': PERSON_ID },
          ...(project.status === 'in-progress'
            ? { creativeWorkStatus: 'In progress' }
            : project.status === 'archived'
              ? { creativeWorkStatus: 'Archived' }
              : {}),
        },
      }
    })

    return {
      ...page,
      '@type': 'CollectionPage',
      mainEntity: {
        '@type': 'ItemList',
        name: 'Selected projects',
        numberOfItems: ordered.length,
        itemListElement,
      },
    }
  }

  if (key === '/capabilities/') {
    return {
      ...page,
      '@type': 'ProfilePage',
      mainEntity: { '@id': PERSON_ID },
    }
  }

  if (key === '/contact/') {
    return {
      ...page,
      '@type': 'ContactPage',
      mainEntity: { '@id': PERSON_ID },
    }
  }

  return page
}
