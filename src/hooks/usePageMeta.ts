import { useEffect } from 'react'
import {
  DEFAULT_DESCRIPTION,
  INDEXABLE_ROBOTS,
  SITE_NAME,
  SITE_URL,
  getPageMeta,
  getPageStructuredData,
} from '../seo'

export { DEFAULT_DESCRIPTION }

/** Creates or updates a `<meta>` tag and returns it. */
function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/**
 * Keeps `<title>`, the description, canonical, robots, Open Graph/Twitter tags
 * and the route's JSON-LD in sync with the current page.
 *
 * Every route is described in `src/seo.ts`; pass its canonical path (e.g.
 * `/work/`) rather than a title, so the client-rendered head and the
 * prerendered HTML always say the same thing.
 *
 * `usePageMeta(null, { noindex: true })` is the 404: it marks the page
 * noindex and drops the canonical/og:url so an error page is never indexed as a
 * duplicate of the homepage. Navigating away restores the indexable tags.
 */
export function usePageMeta(path: string | null, options: { noindex?: boolean } = {}) {
  const noindex = options.noindex ?? false

  useEffect(() => {
    if (noindex || path === null) {
      document.title = `Page not found — ${SITE_NAME}`
      setMeta('meta[name="robots"]', 'name', 'robots', 'noindex, follow')
      document.querySelector('link[rel="canonical"]')?.remove()
      document.querySelector('meta[property="og:url"]')?.remove()
      return
    }

    const meta = getPageMeta(path)
    document.title = meta.title

    setMeta('meta[name="robots"]', 'name', 'robots', INDEXABLE_ROBOTS)
    setMeta('meta[name="description"]', 'name', 'description', meta.description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description)
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE_URL}/og.png`)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', `${SITE_URL}/og.png`)
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = meta.canonical

    setMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical)

    // Replace the route's JSON-LD so SPA navigation does not leave the
    // previous page's schema in the head.
    let schema = document.getElementById('page-schema') as HTMLScriptElement | null
    if (!schema) {
      schema = document.createElement('script')
      schema.id = 'page-schema'
      schema.type = 'application/ld+json'
      document.head.appendChild(schema)
    }
    schema.textContent = JSON.stringify(getPageStructuredData(path))
  }, [path, noindex])
}
