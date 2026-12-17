import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHeader } from './PageHeader'

/**
 * The chooser, as a small window. Opening a project asks where to go and
 * offers every destination as a full-width rule.
 */
function ProjectOverlay({
  project,
  index,
  onClose,
}: {
  project: Project
  index: number
  onClose: () => void
}) {
  const windowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style

    // Land on the window so the question is announced, and stop the page
    // scrolling behind it.
    windowRef.current?.focus()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [])

  /** Escape closes; Tab is trapped inside the window. */
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }

    if (event.key !== 'Tab') return

    const focusable = Array.from(
      windowRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
    )

    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <div
      className="project-overlay"
      onKeyDown={handleKeyDown}
      // Clicking the backdrop dismisses the window, like any other dialog.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="project-overlay__window"
        ref={windowRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-overlay-question"
      >
        <div className="project-overlay__titlebar">
          <div className="traffic-lights">
            {/* Only the red one does anything — the other two are scenery. */}
            <button
              type="button"
              className="traffic-light traffic-light--close"
              onClick={onClose}
              aria-label="Close"
            />
            <span className="traffic-light traffic-light--min" aria-hidden="true" />
            <span className="traffic-light traffic-light--zoom" aria-hidden="true" />
          </div>

          <p className="project-overlay__title">
            {String(index).padStart(2, '0')} / {project.title}
          </p>
        </div>

        <div className="project-overlay__body">
          <h2 className="project-overlay__question" id="project-overlay-question">
            Where do you want to go?
          </h2>

          <ul className="project-overlay__options">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  className="project-overlay__option"
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  {link.label}
                  <span className="arr" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export function Projects() {
  usePageMeta('/work/')

  // Featured projects float to the top; everything else keeps its original order.
  const ordered = [...projects].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))

  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const openProject = openIndex === null ? null : ordered[openIndex]

  return (
    <div className="container">
      <PageHeader
        index="01"
        title="Work"
        lede="Things I am working on, have worked on and will be working on."
      />

      <ul className="project-list" role="list">
        {ordered.map((project, index) => {
          const [primary, ...rest] = project.links

          return (
            <li key={project.id} className="project-row">
              <span className="project-row__index">{String(index + 1).padStart(2, '0')}</span>

              <div className="project-row__title-wrap">
                <h2 className="project-row__title">
                  {project.links.length > 0 ? (
                    <button
                      type="button"
                      className="project-row__trigger"
                      data-project-trigger={project.id}
                      aria-haspopup="dialog"
                      aria-expanded={openIndex === index}
                      onClick={() => setOpenIndex(index)}
                    >
                      {project.title}
                    </button>
                  ) : (
                    project.title
                  )}
                </h2>
              </div>

              {project.summary ? <p className="project-row__summary">{project.summary}</p> : null}

              <div className="project-row__aside">
                {project.tech.length > 0 ? (
                  <p className="project-row__tags">
                    [{project.tech.join(' / ')}]
                  </p>
                ) : null}

                {primary ? (
                  <a
                    className="project-row__link"
                    href={primary.href}
                    target={primary.external ? '_blank' : undefined}
                    rel="noreferrer"
                  >
                    {primary.label}
                    <span className="project-row__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ) : null}

                {rest.map((link) => (
                  <a
                    key={link.href}
                    className="project-row__link"
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </li>
          )
        })}
      </ul>

      {openProject ? (
        <ProjectOverlay
          project={openProject}
          index={(openIndex ?? 0) + 1}
          onClose={() => setOpenIndex(null)}
        />
      ) : null}
    </div>
  )
}
