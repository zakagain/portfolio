import { Link } from 'react-router-dom'
import { profile } from '../data/portfolio'
import { FooterWordmark } from './FooterWordmark'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} {profile.name}. All rights reserved.
        </p>
        <p className="footer__meta">
          <a
            href="https://noiz.bio/zak.io"
            target="_blank"
            rel="me noopener noreferrer"
            className="footer__profile"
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
            <span className="arr" aria-hidden="true">↗</span>
          </a>
          <Link className="footer__legal" to="/privacy/">
            Privacy
          </Link>
          <Link to="/">Home ↑</Link>
        </p>
      </div>

      <FooterWordmark />
    </footer>
  )
}
