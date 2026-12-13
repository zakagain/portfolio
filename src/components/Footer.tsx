import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { profile, socials } from '../data/portfolio'

const year = new Date().getFullYear()

/**
 * The equalizer columns: one entry per bar. Wave durations sit between eleven
 * and eighteen seconds, so the wave reads as a slow tide and a column takes a
 * long breath to reach its crest. `glow` is the twinkle clock, short and
 * different on every column, so neighbouring bars brighten and dim in and out
 * of step. Delays and troughs are all different too, so the columns drift
 * apart and the wave never lands back on the same silhouette.
 */
const BARS = [
  { dur: 12.5, delay: -2.6, min: 0.24, glow: 4.5 },
  { dur: 15.4, delay: -11.0, min: 0.34, glow: 6.2 },
  { dur: 11.2, delay: -1.4, min: 0.18, glow: 7.8 },
  { dur: 17.6, delay: -14.2, min: 0.42, glow: 5.3 },
  { dur: 13.8, delay: -6.0, min: 0.26, glow: 8.4 },
  { dur: 14.6, delay: -9.8, min: 0.38, glow: 6.9 },
  { dur: 11.8, delay: -3.6, min: 0.2, glow: 5.8 },
  { dur: 18.2, delay: -13.0, min: 0.46, glow: 9.2 },
  { dur: 13.0, delay: -7.2, min: 0.3, glow: 7.1 },
  { dur: 15.0, delay: -11.6, min: 0.36, glow: 6.0 },
  { dur: 12.2, delay: -4.2, min: 0.22, glow: 4.8 },
  { dur: 16.4, delay: -8.8, min: 0.4, glow: 8.1 },
  { dur: 14.0, delay: -6.6, min: 0.28, glow: 7.4 },
  { dur: 12.8, delay: -10.4, min: 0.32, glow: 5.5 },
] as const

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)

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
    <footer className="footer" ref={footerRef} onFocus={revealOnFocus}>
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
        style={{ '--bar-count': BARS.length } as CSSProperties}
      >
        {BARS.map((bar, index) => (
          <span
            key={index}
            className="footer__bar"
            style={
              {
                '--bar-dur': `${bar.dur}s`,
                '--bar-delay': `${bar.delay}s`,
                '--bar-min': bar.min,
                '--bar-glow': `${bar.glow}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </footer>
  )
}
