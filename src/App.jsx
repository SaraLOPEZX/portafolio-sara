import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'
import { profile } from './data/portfolio.js'
import { projects } from './data/projects.js'

const homeTitle = `${profile.name} | ${profile.role}`
const homeDescription = 'Portafolio profesional de Sara Londoño López. Análisis de software, desarrollo web, bases de datos, gestión de proyectos e inteligencia artificial. Conoce mis proyectos y formación tecnológica.'

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  const isHome = path === ''
  const project = projects.find(({ slug }) => path === `/proyectos/${slug}`)

  useEffect(() => {
    const title = project ? `${project.title} | ${profile.name}` : isHome ? homeTitle : `Página no encontrada | ${profile.name}`
    const description = project?.description ?? homeDescription
    document.title = title
    document.querySelector('meta[name="description"]').content = description
    document.querySelector('meta[property="og:title"]').content = title
    document.querySelector('meta[property="og:description"]').content = description

    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
  }, [isHome, project])

  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header isHome={isHome} />
      <main id="contenido" tabIndex={-1}>
        {isHome ? <Home /> : project ? <ProjectDetail project={project} /> : (
          <div className="shell detail">
            <h1>Página no encontrada</h1>
            <a className="text-link" href="/">Volver al inicio</a>
          </div>
        )}
      </main>
      <footer className="site-footer">
        <div className="shell footer-row">
          <span>{profile.name} · Portafolio profesional</span>
          <a href={isHome ? '#inicio' : '/#inicio'} className="text-link">Volver al inicio <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  )
}
