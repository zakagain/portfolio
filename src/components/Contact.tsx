import { profile, socials } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHeader } from './PageHeader'

export function Contact() {
  usePageMeta('Contact', 'Get in touch with Zakariya Khalid.')

  return (
    <div className="container">
      <PageHeader index="03" title="Contact" />

      <div className="contact">
        <p className="contact__lead">
          Interested in working together, or just want to say hi? My inbox is open.
        </p>

        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>

        <ul className="contact__links">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'me noopener noreferrer' : undefined}
              >
                <span className="contact__label">{social.label}</span>
                <span className="contact__handle">{social.handle}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          className="contact__profile"
          href="https://noiz.bio/zak.io"
          target="_blank"
          rel="me noopener noreferrer"
        >
          <img
            className="contact__profile-icon"
            src="/noiz-favicon.ico"
            alt=""
            width="18"
            height="18"
            // Suppresses React 19's auto-preload <link> hint that would
            // otherwise break hydration (React error #418).
            loading="lazy"
          />
          <span>Noiz profile</span>
          <span className="arr" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}
