import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Nav } from './Nav'

/** Persistent chrome: nav and footer wrap every route. */
export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Each route is its own document view, so start it at the top.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav />

      {/* The home route leads with the name, so it sits closer to the nav than
          the standard section rhythm would put it. Keying by path remounts the
          route on navigation and replays the fade/settle; the nav stays put. */}
      <main
        id="main"
        key={pathname}
        className={`page${pathname === '/' ? ' page--masthead' : ''}`}
      >
        <Outlet />
      </main>

      {/* The footer hides itself again on every route change: the sheet starts
          its fade from transparent, so nothing may sit visible beneath it. */}
      <Footer route={pathname} />
    </>
  )
}
