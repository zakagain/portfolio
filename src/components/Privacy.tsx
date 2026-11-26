import { privacy } from '../data/privacy'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHeader } from './PageHeader'

/**
 * The privacy policy. Same skeleton as the other standalone pages — an index,
 * a headline and a lede, then one ruled section per part of the policy — so it
 * picks up the hairline sweep and route fade without any new motion code.
 */
export function Privacy() {
  usePageMeta(
    'Privacy',
    'What this site collects, why it collects it, and how to turn analytics off.',
  )

  return (
    <div className="container">
      <PageHeader
        index="04"
        title="Privacy"
        lede="What this site collects, why it collects it, and how to stop it."
      />

      <p className="legal__updated">Last updated {privacy.lastUpdated}</p>

      {privacy.sections.map((section) => (
        <section className="section" key={section.id} aria-labelledby={`${section.id}-label`}>
          <h2 className="section__label" id={`${section.id}-label`}>
            {section.label}
          </h2>

          <div className="legal">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {section.list ? (
              <ul className="legal__list">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}

            {section.after
              ? section.after.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
              : null}
          </div>
        </section>
      ))}
    </div>
  )
}
