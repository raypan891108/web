import { projects } from '../data/profile'

const hasLink = (url) => url && url !== '#'

function ProjectCard({ p }) {
  const imageHref = hasLink(p.demo) ? p.demo : hasLink(p.link) ? p.link : null
  const image = p.image && (
    <img
      className="project-image"
      src={`${import.meta.env.BASE_URL}${p.image}`}
      alt={p.imageAlt || p.name}
      loading="lazy"
    />
  )

  return (
    <div className="card">
      {image &&
        (imageHref ? (
          <a href={imageHref} target="_blank" rel="noreferrer">
            {image}
          </a>
        ) : (
          image
        ))}
      <h3>
        {hasLink(p.link) ? (
          <a href={p.link} target="_blank" rel="noreferrer">
            {p.name} ↗
          </a>
        ) : (
          p.name
        )}
      </h3>
      <div className="meta">
        {p.period}
        {hasLink(p.demo) && (
          <>
            {' · '}
            <a href={p.demo} target="_blank" rel="noreferrer">
              Live Demo ↗
            </a>
          </>
        )}
      </div>
      <p style={{ margin: 0, color: 'var(--text-muted)' }}>{p.description}</p>
      <div className="tag-list">
        {p.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function Projects() {
  const main = projects.filter((p) => p.category !== 'side')
  const side = projects.filter((p) => p.category === 'side')

  return (
    <div>
      <h1 className="page-title">Projects</h1>
      <p className="page-subtitle">個人專案與作品集</p>

      <section className="section">
        <h3 className="section-title">主要作品</h3>
        {main.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </section>

      <section className="section">
        <h3 className="section-title">Side Projects</h3>
        {side.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </section>
    </div>
  )
}

export default Projects
