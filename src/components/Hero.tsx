import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import type { CSSProperties, ReactNode } from 'react'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { pullPage, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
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
  const navigate = useNavigate()
  const slide = useRef<HTMLDivElement>(null)

  // The page leans in as the thumb is pulled. What it returns stops it.
  useEffect(() => {
    const control = slide.current?.querySelector('[data-glass-value]')
    if (control) return pullPage(control)
  }, [])

  const openWork = () => {
    const work = Promise.resolve()
    const change = () => {
      // The new route must be rendered before the view transition takes its picture.
      flushSync(() => navigate(hero.jump.to))
    }
    const control = slide.current?.querySelector('[data-glass-value]')
    if (!control || !sweepPage({ ...sweepFrom(control), work, change })) void work.then(change)
    // The slide stays pending until the page has been handed over.
    return work
  }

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

          {/* Room for the thumb's shadow: the page leans in around this box. */}
          <div ref={slide} data-sweep-keep="" className="hero__slide">
            <GlassSlideToConfirm
              size="md"
              fillClassName="bg-[var(--fg)] text-[var(--bg)]"
              pendingLabel="Opening work"
              successLabel="Opening work"
              onConfirm={openWork}
            >
              {hero.jump.label}
            </GlassSlideToConfirm>
          </div>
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
