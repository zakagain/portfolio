import { Link } from 'react-router-dom'
import type { CSSProperties, ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { hero, metrics, profile } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'

const ORCA_SYSTEMS = 'Orca Systems'
const ORCA_SYSTEMS_URL = 'https://orcaservers.com/'

/** Turns visible mentions of Orca Systems into external links. */
function linkOrcaSystems(text: string): ReactNode {
  const index = text.indexOf(ORCA_SYSTEMS)

  if (index === -1) {
    return text
  }

  return (
    <>
      {text.slice(0, index)}
      <a href={ORCA_SYSTEMS_URL} target="_blank" rel="noreferrer">
        {ORCA_SYSTEMS}
      </a>
      {text.slice(index + ORCA_SYSTEMS.length)}
    </>
  )
}

export function Hero() {
  usePageMeta('/')

  return (
    <div className="container hero">
      <p className="hero__eyebrow">
        {profile.descriptor} · {profile.location}
      </p>

      <div className="hero__split">
        <div className="hero__lead">
          {/* The name is the masthead: the site's own voice, set larger than
              anything else on the page. Each glyph is its own span so the
              line can carry a slow travelling wave; the heading keeps the
              full name in its aria-label for screen readers. */}
          <h1 className="hero__name" aria-label={profile.name}>
            <span className="hero__name-line">
              {profile.name.split('').map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className={char === ' ' ? 'hero__char hero__char--space' : 'hero__char'}
                  style={{ '--char-index': index } as CSSProperties}
                  aria-hidden="true"
                >
                  {char}
                </span>
              ))}
            </span>
          </h1>

          <p className="hero__statement">{hero.statement}</p>
        </div>

        <div className="hero__aside">
          <p className="hero__abstract">
            {hero.abstract.map((line) => (
              <span key={line} className="hero__abstract-line">
                {linkOrcaSystems(line)}
              </span>
            ))}
          </p>

          <GlassButton
            asChild
            size="md"
            material="tinted"
            className="mt-5 self-start bg-[var(--surface)] text-[var(--fg)]"
            icon={
              <span className="arr" aria-hidden="true">
                ↓
              </span>
            }
          >
            <Link to={hero.jump.to}>{hero.jump.label}</Link>
          </GlassButton>
        </div>
      </div>

      <dl className="metrics">
        {metrics.map((metric) => (
          <div key={metric.label} className="metric">
            <dt className="metric__value">{metric.value}</dt>
            <dd className="metric__label">{linkOrcaSystems(metric.label)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
