import { experiences } from '../data/portfolio.js'
import { projects } from '../data/projects.js'
import Section from './Section.jsx'
import TagList from './TagList.jsx'

export default function Experience() {
  return (
    <Section
      id="experiencia"
      title="Experiencia profesional y técnica"
      intro="Mi trayectoria combina experiencia laboral en desarrollo web y automatización, proyectos de software, liderazgo de equipos y participación en las diferentes etapas del ciclo de desarrollo, desde el análisis de requerimientos hasta la implementación de soluciones tecnológicas."
    >
      <ol className="experience-list" role="list">
        {experiences.map(({ company, role, type, period, description, contributions, training, skills, projectSlug }) => {
          const project = projects.find(({ slug }) => slug === projectSlug)

          return (
            <li key={company}>
              <article className="panel education-card">
                <div className="project-meta">
                  <span className="status experience-type">{type}</span>
                  {period && <span className="copy text-sm">{period}</span>}
                </div>
                <div className="grid gap-1">
                  <p className="eyebrow">{company}</p>
                  <h3>{role}</h3>
                  {project && <p className="copy">{project.title}</p>}
                </div>
                <p className="copy">{description}</p>
                <ul className="detail-list">{contributions.map((item) => <li key={item}>{item}</li>)}</ul>
                {training && <p className="copy">{training}</p>}
                <div className="tag-group">
                  <p>Competencias relacionadas</p>
                  <TagList items={skills} />
                </div>
                {project?.repository && (
                  <div className="tag-group">
                    <p>{project.toolsLabel}</p>
                    <TagList items={project.tools} />
                  </div>
                )}
                {project && (
                  <div className="actions">
                    <a className="text-link" href={`/proyectos/${project.slug}`}>Ver caso de estudio <span className="sr-only">de {project.title}</span></a>
                    {project.repository && <a className="text-link" href={project.repository}>Ver repositorio de EPS EGCM</a>}
                  </div>
                )}
              </article>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
