import { skillGroups } from '../data/profile'

const TIERS = [
  { key: 'core', label: '主力' },
  { key: 'familiar', label: '使用過' },
]

function Skills() {
  return (
    <div>
      <h1 className="page-title">Skills</h1>
      <p className="page-subtitle">分成主力技能與使用過的技術</p>

      {skillGroups.map((group) => (
        <section className="section" key={group.category}>
          <h3 className="section-title">{group.category}</h3>
          <div className="card" style={{ marginBottom: 0 }}>
            {TIERS.map(
              (tier) =>
                group[tier.key]?.length > 0 && (
                  <div className="skill-tier" key={tier.key}>
                    <div className="skill-tier-label">{tier.label}</div>
                    <div className="tag-list" style={{ marginTop: 0, gap: 8 }}>
                      {group[tier.key].map((s) => (
                        <span
                          key={s}
                          className={`tag tag-skill ${tier.key === 'core' ? 'tag-core' : ''}`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )
            )}
          </div>
        </section>
      ))}
    </div>
  )
}

export default Skills
