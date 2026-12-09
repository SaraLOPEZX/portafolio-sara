import { primaryStack, professionalSkills, technicalSkills } from '../data/skills.js'
import Section from './Section.jsx'
import TagList from './TagList.jsx'

export default function Skills() {
  return (
    <Section id="habilidades" title="Tecnologías y competencias" intro="Herramientas y conocimientos que aplico en la construcción de soluciones digitales.">
      <section className="skills-stack" aria-labelledby="stack-title">
        <div className="grid gap-1">
          <h3 id="stack-title" className="text-lg font-semibold">Mi stack principal</h3>
          <p className="copy text-sm">Tecnologías con las que trabajo con mayor confianza</p>
        </div>
        <ul className="skills-stack-list" role="list">
          {primaryStack.map(({ name, logo }) => (
            <li key={name}>
              <img src={logo} alt="" width="40" height="40" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel competency-panel" aria-labelledby="technical-skills-title">
        <h3 id="technical-skills-title">Competencias técnicas</h3>
        <div className="competency-rows">
          {technicalSkills.map(({ title, icon, groups }) => (
            <div className="competency-row" key={title}>
              <div className="competency-heading">
                <span className="competency-icon" aria-hidden="true">{icon}</span>
                <h4>{title}</h4>
              </div>
              {groups.map(({ label, items }) => (
                <div className="tag-group" key={label ?? title}>
                  {label && <span className="competency-label">{label}</span>}
                  <TagList items={items} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="professional-skills" aria-labelledby="professional-skills-title">
        <h3 id="professional-skills-title">Competencias profesionales</h3>
        <ul role="list">
          {professionalSkills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>
    </Section>
  )
}
