import { usePageMeta } from '../hooks/usePageMeta'
import { PageHeader } from './PageHeader'
import { ExperienceList } from './Experience'
import { Profile } from './Profile'
import { SkillsList } from './Skills'

/**
 * Everything about what Zakariya does, in one page: the profile, the toolkit
 * and the work history. The old /about, /skills and /experience routes
 * redirect here.
 */
export function Capabilities() {
  usePageMeta(
    'Capabilities',
    'What Zakariya Khalid does: independent design engineering, full-stack web apps and self-hosted infrastructure.',
  )

  return (
    <div className="container">
      <PageHeader
        index="02"
        title="Capabilities"
        lede="Design engineering, full-stack web apps and self-hosted infrastructure."
      />

      <section className="section">
        <h2 className="section__label">Profile</h2>
        <Profile />
      </section>

      <section className="section">
        <h2 className="section__label">Toolkit</h2>
        <SkillsList />
      </section>

      <section className="section">
        <h2 className="section__label">Experience</h2>
        <ExperienceList />
      </section>
    </div>
  )
}
