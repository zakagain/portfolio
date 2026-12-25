import { GlassButton } from '@/components/liquid-glass/glass-button'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'
import { projects } from '../data/portfolio'
import type { Link as ProjectLink } from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageHeader } from './PageHeader'

function openLink(link: ProjectLink) {
  if (link.external) {
    window.open(link.href, '_blank', 'noopener,noreferrer')
  } else {
    // /tokens/ is a static dashboard outside the SPA, so give it a real load.
    window.location.assign(link.href)
  }
}

export function Projects() {
  usePageMeta('/work/')

  // Featured projects float to the top; everything else keeps its original order.
  const ordered = [...projects].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))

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
                    <GlassDropdownMenu>
                      <GlassDropdownMenuTrigger className="project-row__trigger">
                        {project.title}
                      </GlassDropdownMenuTrigger>
                      <GlassDropdownMenuContent align="start">
                        {project.links.map((link) => (
                          <GlassDropdownMenuItem
                            key={link.href}
                            className="min-h-11"
                            onSelect={() => openLink(link)}
                          >
                            {link.label}
                            <span className="arr ml-auto opacity-60" aria-hidden="true">
                              ↗
                            </span>
                          </GlassDropdownMenuItem>
                        ))}
                      </GlassDropdownMenuContent>
                    </GlassDropdownMenu>
                  ) : (
                    project.title
                  )}
                </h2>
              </div>

              {project.summary ? <p className="project-row__summary">{project.summary}</p> : null}

              <div className="project-row__aside">
                {project.tech.length > 0 ? (
                  <p className="project-row__tags">[{project.tech.join(' / ')}]</p>
                ) : null}

                {primary ? (
                  <GlassButton
                    asChild
                    size="sm"
                    material="tinted"
                    className="bg-[var(--surface)] text-[var(--fg)]"
                    icon={<span aria-hidden="true">↗</span>}
                  >
                    <a
                      href={primary.href}
                      target={primary.external ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      {primary.label}
                    </a>
                  </GlassButton>
                ) : null}

                {rest.map((link) => (
                  <GlassButton
                    key={link.href}
                    asChild
                    size="sm"
                    material="tinted"
                    className="bg-[var(--surface)] text-[var(--fg)]"
                  >
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      {link.label}
                    </a>
                  </GlassButton>
                ))}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
