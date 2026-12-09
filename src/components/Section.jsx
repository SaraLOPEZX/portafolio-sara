export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-titulo`} className="section shell">
      <div className="section-heading">
        <h2 id={`${id}-titulo`}>{title}</h2>
        {intro && <p className="copy">{intro}</p>}
      </div>
      {children}
    </section>
  )
}
