import { projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { t } from '@/i18n'
import type { Project } from '@/types'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const copy = t.projects[project.slug]
  if (!copy) return null

  return (
    <article className="card">
      <div className="card__meta">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span>{project.year}</span>
      </div>

      <h3 className="card__title">{project.title}</h3>
      <p className="card__kind">{copy.kind}</p>
      <p className="card__summary">{copy.summary}</p>

      <ul className="card__highlights">
        {copy.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <p className="card__role">
        <span>{t.work.roleLabel}</span> {copy.role}
      </p>

      <ul className="card__stack" aria-label={`${t.work.stackLabel} ${project.title}`}>
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="card__links">
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer noopener">
            {t.work.live} ↗
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer noopener">
            {t.work.repo} ↗
          </a>
        )}
      </div>

      {copy.archived && <p className="card__note">{copy.archived}</p>}
    </article>
  )
}

export function Work() {
  const featured = projects.filter((project) => project.slug === 'new-tenis-store')

  return (
    <section className="section" id="trabalho" aria-labelledby="work-title">
      <div className="wrap">
        <header className="section__head">
          <p className="eyebrow">{t.work.eyebrow}</p>
          <h2 className="section__title" id="work-title">
            {t.work.title}
          </h2>
          <p className="section__lead">{t.work.lead}</p>
        </header>

        <div className="grid grid--single">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 60}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
