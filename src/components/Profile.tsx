import { bio } from '../data/portfolio'

/**
 * The profile block: the prose, the facts and what is currently on.
 * A section of the Capabilities page rather than a page of its own.
 */
export function Profile() {
  return (
    <div className="about">
      <div className="about__prose">
        {bio.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <aside className="about__side">
        <dl className="facts">
          {bio.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        {bio.currently.length > 0 ? (
          <div className="about__currently">
            <h3>Currently</h3>
            <ul>
              {bio.currently.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </aside>
    </div>
  )
}
