import { about, education, languages, pillars, process } from '../data/portfolio.js'
import { projects } from '../data/projects.js'
import Contact from './Contact.jsx'
import Experience from './Experience.jsx'
import Hero from './Hero.jsx'
import ProjectCard from './ProjectCard.jsx'
import Section from './Section.jsx'
import Skills from './Skills.jsx'
import TagList from './TagList.jsx'

export default function Home() {
  return (
    <>
      <div className="hero-background"><Hero /></div>
      <Section id="sobre-mi" title="Sobre mí">
        <div className="about-grid">
          <div className="prose-copy">{about.map((paragraph) => <p className="copy" key={paragraph}>{paragraph}</p>)}</div>
          <div className="grid gap-3">
            {pillars.map(([title, description]) => (
              <article className="panel pillar" key={title}>
                <h3>{title}</h3>
                <p className="copy">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <Experience />
      <Skills />
      <Section id="metodologia" title="De la idea a la solución" intro="Mi enfoque combina análisis, diseño, desarrollo y validación para transformar necesidades en soluciones funcionales.">
        <ol className="process" role="list">
          {process.map(({ title, category, icon, description }, index) => (
            <li key={title}>
              <span className="process-icon" aria-hidden="true">{icon}</span>
              <div className="process-copy">
                <p className="step-number">{String(index + 1).padStart(2, '0')} · {category}</p>
                <h3>{title}</h3>
                <p className="copy">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="proyectos" title="Proyectos">
        <div className="project-groups">
          <div>
            <h3 className="group-heading">Proyectos realizados</h3>
            <div className="project-grid">{projects.filter(({ planned }) => !planned).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
          </div>
          <div>
            <h3 className="group-heading">Proyectos personales en planeación</h3>
            <div className="project-grid">{projects.filter(({ planned }) => planned).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
          </div>
        </div>
      </Section>
      <Section id="formacion" title="Formación académica">
        <div className="project-grid">
          {education.map(({ title, institution, description, status, period, skills }) => (
            <article key={title} className="panel education-card">
              <div className="project-meta"><p className="eyebrow">{institution}</p>{status && <span className="status">{status}</span>}</div>
              <h3>{title}</h3>
              <p className="eyebrow">{period}</p>
              <p className="copy">{description}</p>
              <TagList items={skills} />
            </article>
          ))}
        </div>
        <div className="panel education-card">
          <h3>Formación complementaria e idiomas</h3>
          <p className="copy">Programación avanzada (Udemy) y Ciberseguridad (Google).</p>
          <p className="copy">{languages}</p>
        </div>
      </Section>
      <Contact />
    </>
  )
}
