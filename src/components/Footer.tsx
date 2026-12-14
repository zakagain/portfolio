import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { profile, socials } from '../data/portfolio'

const year = new Date().getFullYear()

/**
 * The equalizer columns: seven wide bars, one entry per column, holding the
 * height each one stands at. They never move, so the silhouette is the whole
 * composition: a symmetrical stepped arch that rises to the centre column and
 * falls back to the edges.
 */
const BAR_HEIGHTS = [32, 52, 72, 95, 72, 52, 32] as const

export function Footer({ route }: { route: string }) {
  const footerRef = useRef<HTMLElement>(null)

  // The block stays hidden until the reader has moved the page. The sheet above
  // it fades in from transparent on load and on every route change, so a footer
  // painted underneath would flash through for the length of that fade; by the
  // time it can physically be seen, it is already faded in.
  const [visible, setVisible] = useState(false)
  const [seenRoute, setSeenRoute] = useState(route)

  // A new route starts back at the top, so the footer hides again before the
  // new page paints. This is the documented adjust-state-on-prop-change
  // pattern: it runs during render, ahead of the paint that shows the fade.
  if (route !== seenRoute) {
    setSeenRoute(route)
    setVisible(false)
  }

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 20)
    update()

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // The footer is fixed under the page, so its own height is what the page
  // must scroll past to uncover it. Publish that height as --footer-height and
  // let the page sheet's margin read it: no magic numbers, and it stays right
  // when the bars change height, the links wrap, or the text reflows.
  useEffect(() => {
    const el = footerRef.current
    if (!el) return

    const sync = () => {
      const height = Math.ceil(el.getBoundingClientRect().height)
      document.documentElement.style.setProperty('--footer-height', `${height}px`)
    }

    sync()

    const observer = new ResizeObserver(sync)
    observer.observe(el)

    return () => {
      observer.disconnect()
      document.documentElement.style.removeProperty('--footer-height')
    }
  }, [])

  // A fixed footer is always "on screen" to the browser, so tabbing into it
  // would focus links that the page sheet still covers. Bring the page to the
  // end as soon as anything in the footer takes focus.
  const revealOnFocus = () => {
    const doc = document.documentElement
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: doc.scrollHeight,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  return (
    <footer
      className={`footer${visible ? ' footer--visible' : ''}`}
      ref={footerRef}
      onFocus={revealOnFocus}
    >
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} {profile.name}. All rights reserved.
        </p>
        <ul className="footer__links">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                {...(social.external
                  ? { target: '_blank', rel: 'me noopener noreferrer' }
                  : {})}
              >
                {social.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://noiz.bio/zak.io"
              target="_blank"
              rel="me noopener noreferrer"
            >
              <img
                src="/noiz-favicon.ico"
                alt=""
                width="14"
                height="14"
                // React 19 auto-preloads SSR images into a <link> hint; that hint
                // lands inside #root and breaks hydration (React error #418).
                // Lazy loading suppresses it — this image never needs preloading.
                loading="lazy"
              />
              <span>Noiz</span>
              <span className="arr" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
          <li>
            <Link to="/privacy/">Privacy</Link>
          </li>
          <li>
            <Link to="/">Home ↑</Link>
          </li>
        </ul>
      </div>

      {/* Decoration only: every word the footer says is in the line above. */}
      <div
        className="footer__bars"
        aria-hidden="true"
        style={{ '--bar-count': BAR_HEIGHTS.length } as CSSProperties}
      >
        {BAR_HEIGHTS.map((height, index) => (
          <span
            key={index}
            className="footer__bar"
            style={{ '--bar-height': `${height}%` } as CSSProperties}
          />
        ))}
      </div>

      {/* Print grain. The noise is generated by an SVG filter instead of a
          tiled background image, so it is rendered at the screen's own pixel
          grid: every speckle is a sharp 1px dot, never a scaled-up blur. One
          static rect, no animation, no pointer events — the text above it and
          the links inside it stay crisp and clickable. */}
      <svg className="footer__grain" aria-hidden="true" focusable="false">
        <filter id="footer-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="4"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix type="saturate" values="0" in="noise" result="monoNoise" />
          <feComponentTransfer in="monoNoise" result="highContrastNoise">
            <feFuncR type="linear" slope="3.0" intercept="-0.9" />
            <feFuncG type="linear" slope="3.0" intercept="-0.9" />
            <feFuncB type="linear" slope="3.0" intercept="-0.9" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#footer-grain)" />
      </svg>
    </footer>
  )
}
