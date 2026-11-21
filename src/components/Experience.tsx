import type { ReactNode } from 'react'
import { experience } from '../data/portfolio'

/** Turns bare URLs in summary text into clickable external links. */
function linkify(text: string): ReactNode {
  return text.split(/(https?:\/\/[^\s)]+)/).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noreferrer">
        {part}
      </a>
    ) : (
      part
    ),
  )
}

/**
 * The work history, one row per role. A section of the Capabilities page
 * rather than a page of its own.
 */
export function ExperienceList() {
  return (
    <ol className="timeline">
      {experience.map((item) => (
        <li key={`${item.organisation}-${item.start}`} className="timeline__item">
          <p className="timeline__period">
            {item.start} — {item.end ?? 'Present'}
          </p>

          <div className="timeline__body">
            <h3>{item.role}</h3>
            <p className="timeline__org">
              {item.link ? (
                <a
                  href={item.link.href}
                  target={item.link.external ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  {item.link.label}
                </a>
              ) : (
                item.organisation
              )}
              {item.location ? <span className="timeline__location"> · {item.location}</span> : null}
            </p>
            {item.summary ? <p className="timeline__summary">{linkify(item.summary)}</p> : null}

            {item.highlights && item.highlights.length > 0 ? (
              <ul className="timeline__highlights">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}

            {item.tech && item.tech.length > 0 ? (
              <ul className="tags">
                {item.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
