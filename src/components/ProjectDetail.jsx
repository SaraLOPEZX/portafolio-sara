import ProjectGallery from './ProjectGallery.jsx'
import TagList from './TagList.jsx'

function DetailBlock({ detail }) {
  const { title, text, items, ordered, flowLabel, flow } = detail
  const List = ordered ? 'ol' : 'ul'

  return (
    <section className="panel detail-block">
      <h2>{title}</h2>
      {text && <p className="copy">{text}</p>}
      {items && <List className={`detail-list ${ordered ? 'numbered' : ''}`}>{items.map((item) => <li key={item}>{item}</li>)}</List>}
      {flow && (
        <div className="tag-group">
          <p>{flowLabel}</p>
          <ol className="flow" role="list">{flow.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
      )}
    </section>
  )
}

export default function ProjectDetail({ project }) {
  return (
    <article className="shell detail">
      <a className="text-link" href="/#proyectos"><span aria-hidden="true">←</span> Volver a proyectos</a>
      <div className="detail-heading">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <span className={project.planned ? 'status planned' : 'status'}>{project.status}</span>
        <p className="copy">{project.description}</p>
        {project.repository && <a className="text-link" href={project.repository}>Ver repositorio en GitHub <span aria-hidden="true">↗</span></a>}
      </div>
      <ProjectGallery project={project} />
      <div className="panel detail-facts">
        <div className="tag-group"><h2>{project.toolsLabel}</h2><TagList items={project.tools} /></div>
        <div className="tag-group"><h2>{project.planned ? 'Competencias por fortalecer' : 'Competencias demostradas'}</h2><TagList items={project.skills} /></div>
      </div>
      <div className="grid gap-4">{project.details.map((detail) => <DetailBlock key={detail.title} detail={detail} />)}</div>
      <a className="text-link" href="/#proyectos"><span aria-hidden="true">←</span> Volver a proyectos</a>
    </article>
  )
}
