import { useRef, useState } from 'react'

export function ProjectCover({ project }) {
  const { cover } = project
  return (
    <figure>
      {cover.src ? (
        <img className="project-media" src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} loading="lazy" decoding="async" />
      ) : (
        <div className={`project-media concept ${cover.theme}`} aria-hidden="true">
          <div className="concept-symbols">{cover.symbols.map((symbol) => <span key={symbol}>{symbol}</span>)}</div>
          <span>{project.shortTitle}</span>
        </div>
      )}
      <figcaption>{cover.caption}</figcaption>
    </figure>
  )
}

export default function ProjectGallery({ project }) {
  const dialog = useRef(null)
  const [selected, setSelected] = useState(null)
  const images = [...(project.cover.src ? [project.cover] : []), ...(project.gallery ?? [])]
  if (!images.length) return <ProjectCover project={project} />

  function enlarge(image) {
    setSelected(image)
    dialog.current.showModal()
  }

  return (
    <div className="gallery">
      <ProjectCover project={project} />
      <div className="actions">
        {images.map((image, index) => (
          <button key={image.src} type="button" className="button secondary" onClick={() => enlarge(image)}>
            {index === 0 && project.cover.src ? 'Ampliar portada' : `Ampliar imagen ${project.cover.src ? index : index + 1}`}
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-labelledby="gallery-title" className="gallery-dialog" onClose={() => setSelected(null)}>
        <div className="dialog-bar">
          <h2 id="gallery-title">Vista ampliada</h2>
          <form method="dialog"><button className="button secondary" type="submit">Cerrar <span aria-hidden="true">×</span></button></form>
        </div>
        {selected && (
          <figure>
            <img src={selected.src} width={selected.width} height={selected.height} alt={selected.alt} />
            <figcaption>{selected.caption || selected.alt}</figcaption>
          </figure>
        )}
      </dialog>
    </div>
  )
}
