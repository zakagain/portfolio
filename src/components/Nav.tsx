import { Link, useLocation } from 'react-router-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { navLinks, profile } from '../data/portfolio'
import { ThemeToggle } from './ThemeToggle'

/** Both `/work` and `/work/` count as the same section. */
function isActive(pathname: string, to: string) {
  const current = pathname.replace(/\/+$/, '') || '/'
  return current === to.replace(/\/+$/, '')
}

function NavLinkItem({ to, label }: { to: string; label: string }) {
  const { pathname } = useLocation()
  const active = isActive(pathname, to)

  return (
    <li>
      <GlassButton
        asChild
        size="sm"
        material="tinted"
        className={
          active
            ? 'bg-[var(--fg)] text-[var(--bg)]'
            : 'bg-[var(--surface)] text-[var(--fg)]'
        }
      >
        <Link to={to} aria-current={active ? 'page' : undefined}>
          {label}
        </Link>
      </GlassButton>
    </li>
  )
}

export function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        {/* Masthead line, set the way a document header is set: the name, a
            rule, then the section you are in. Both the name and "Index" are
            the way home. */}
        <p className="nav__brand">
          <Link className="nav__name" to="/">
            {profile.name}
          </Link>
          <span className="nav__sep" aria-hidden="true">
            //
          </span>
          <Link className="nav__home" to="/">
            Index
          </Link>
        </p>

        <nav className="nav__menu" aria-label="Main">
          <ul className="nav__links">
            {navLinks.map((link) => (
              <NavLinkItem key={link.to} to={link.to} label={link.label} />
            ))}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  )
}
