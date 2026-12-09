import { useEffect, useRef, useState } from 'react'
import { sections } from '../data/portfolio.js'

export default function Header({ isHome }) {
  const [active, setActive] = useState('inicio')
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    if (!isHome) return

    function updateActiveSection() {
      const current = sections.findLast(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= 140)
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? 'contacto' : current?.id ?? 'inicio')
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [isHome])

  function closeWithEscape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={closeWithEscape}>
      <div className="shell header-row">
        <a className="monogram" href={isHome ? '#inicio' : '/#inicio'} aria-label="Sara Londoño López, inicio">SL</a>
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          {open ? 'Cerrar menú' : 'Menú'} <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
        <nav id="site-navigation" aria-label="Navegación principal" className={open ? 'nav-links is-open' : 'nav-links'}>
          <ul role="list">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a href={isHome ? `#${id}` : `/#${id}`} aria-current={isHome && active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
