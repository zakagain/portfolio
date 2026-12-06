import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

// Re-exported so scripts/prerender.mjs can build the head from the same
// route table the client uses (titles, canonicals, JSON-LD).
export { ROUTE_PATHS, getPageMeta, getPageStructuredData } from './seo'

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}