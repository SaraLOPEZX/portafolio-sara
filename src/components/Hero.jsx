import { profile } from '../data/portfolio.js'

export default function Hero() {
  const [firstName, ...surnames] = profile.name.split(' ')
  return (
    <section id="inicio" tabIndex={-1} className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Hola, soy</p>
        <h1 id="hero-title">{firstName} <span>{surnames.join(' ')}</span></h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-value">{profile.value}</p>
        <p className="copy hero-intro">{profile.introduction}</p>
        <ul className="hero-credentials" role="list" aria-label="Credenciales">
          {profile.credentials.map((credential) => <li key={credential}>{credential}</li>)}
        </ul>
        <div className="actions">
          <a href="#proyectos" className="button primary">Explorar mis proyectos <span aria-hidden="true">↗</span></a>
          <a href={profile.cv} className="button resume-button" download>Descargar CV <span aria-hidden="true">↓</span></a>
          <a href="#contacto" className="text-link">Contáctame</a>
        </div>
        <p className="location"><span aria-hidden="true">⌖</span> {profile.location} · {profile.availability}</p>
      </div>
      <figure className="portrait">
        <div className="portrait-frame">
          {profile.portrait
            ? <img src={profile.portrait} alt={`Retrato de ${profile.name}`} width="1536" height="1536" fetchPriority="high" />
            : <span className="portrait-placeholder" aria-hidden="true">SL</span>}
        </div>
      </figure>
    </section>
  )
}
