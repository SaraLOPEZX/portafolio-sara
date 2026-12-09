import { useState } from 'react'
import { profile } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function Contact() {
  const [feedback, setFeedback] = useState('')
  const phoneDigits = profile.phone.replace(/\D/g, '')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Correo copiado.')
    } catch {
      setFeedback('Selecciona la dirección de correo para copiarla manualmente.')
    }
  }

  return (
    <Section id="contacto" title="Construyamos algo juntos" intro={profile.contact}>
      <div className="panel contact-panel">
        <address>
          <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="text-link" href={`tel:+${phoneDigits}`}>{profile.phone}</a>
          <span>{profile.location}</span>
        </address>
        <div className="actions">
          <a href={`mailto:${profile.email}`} className="button primary">Enviar correo</a>
          <a href={`https://wa.me/${phoneDigits}`} className="button secondary">WhatsApp <span aria-hidden="true">↗</span></a>
          <button className="button secondary" type="button" onClick={copyEmail}>Copiar correo</button>
          <a href={profile.linkedin} className="button secondary">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href={profile.github} className="button secondary">GitHub <span aria-hidden="true">↗</span></a>
          {profile.cv && <a href={profile.cv} className="button secondary" download>Descargar CV</a>}
        </div>
        <p className="copy feedback" role="status">{feedback}</p>
      </div>
    </Section>
  )
}
