import { skills } from '../data/portfolio'

/**
 * The toolkit, set as a ruled grid. A section of the Capabilities page
 * rather than a page of its own.
 */
export function SkillsList() {
  return (
    <div className="skill-groups">
      {skills.map((group) => (
        <div key={group.category} className="skill-group">
          <ul className="skill-grid" role="list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
