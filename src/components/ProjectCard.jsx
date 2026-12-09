import { ProjectCover } from './ProjectGallery.jsx'
import TagList from './TagList.jsx'

export default function ProjectCard({ project }) {
  const { slug, title, category, status, planned, description, toolsLabel, tools, skills } = project
  return (
    <article className="panel project-card">
      <ProjectCover project={project} />
      <div className="project-card-content">
        <div className="project-meta">
          <p className="eyebrow">{category}</p>
          <span className={planned ? 'status planned' : 'status'}>{status}</span>
        </div>
        <h4>{title}</h4>
        <p className="copy">{description}</p>
        <div className="tag-group"><p>{toolsLabel}</p><TagList items={tools} /></div>
        <div className="tag-group"><p>{planned ? 'Competencias por fortalecer' : 'Competencias demostradas'}</p><TagList items={skills} /></div>
        <a className="text-link" href={`/proyectos/${slug}`} aria-label={`Ver caso de estudio de ${title}`}>Ver caso de estudio <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  )
}
