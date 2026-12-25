import { GlassButton } from '@/components/liquid-glass/glass-button'
import { profile, socials } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHeader } from './PageHeader'

export function Contact() {
  usePageMeta('/contact/')

  return (
    <div className="container">
      <PageHeader index="03" title="Contact" />

      <div className="contact">
        <p className="contact__lead">
          Interested in working together, or just want to say hi? My inbox is open.
        </p>

        <GlassButton
          asChild
          size="lg"
          material="tinted"
          className="contact__email bg-[var(--fg)] text-[var(--bg)]"
          icon={<span aria-hidden="true">↗</span>}
        >
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </GlassButton>

        <ul className="contact__socials">
          {socials.map((social) => (
            <li key={social.label}>
              <GlassButton
                asChild
                size="md"
                material="tinted"
                className="bg-[var(--surface)] text-[var(--fg)]"
                icon={<span aria-hidden="true">↗</span>}
              >
                <a
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'me noopener noreferrer' : undefined}
                >
                  <span>{social.label}</span>
                  <span className="contact__handle">{social.handle}</span>
                </a>
              </GlassButton>
            </li>
          ))}
          <li>
            <GlassButton
              asChild
              size="md"
              material="tinted"
              className="bg-[var(--surface)] text-[var(--fg)]"
              icon={
                <img
                  src="/noiz-favicon.ico"
                  alt=""
                  width="18"
                  height="18"
                  // Suppresses React 19's auto-preload <link> hint that would
                  // otherwise break hydration (React error #418).
                  loading="lazy"
                />
              }
              iconPosition="start"
            >
              <a href="https://noiz.bio/zak.io" target="_blank" rel="me noopener noreferrer">
                Noiz profile
              </a>
            </GlassButton>
          </li>
        </ul>
      </div>
    </div>
  )
}
