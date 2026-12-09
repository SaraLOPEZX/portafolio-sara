import java from '../assets/icons/java-original.svg'
import python from '../assets/icons/python-original.svg'
import html5 from '../assets/icons/html5-original.svg'
import css3 from '../assets/icons/css3-original.svg'

export const primaryStack = [
  { name: 'Java', logo: java },
  { name: 'Python', logo: python },
  { name: 'HTML5', logo: html5 },
  { name: 'CSS3', logo: css3 },
]

export const technicalSkills = [
  {
    title: 'Desarrollo web',
    icon: '⌘',
    groups: [{ items: ['JavaScript', 'React', 'Vite', 'Diseño responsive', 'C# (conocimiento complementario)'] }],
  },
  {
    title: 'Backend y bases de datos',
    icon: '▤',
    groups: [{ items: ['Node.js', 'Express', 'Integración de API', 'Fundamentos de API REST', 'SQL', 'PostgreSQL', 'MongoDB', 'Supabase'] }],
  },
  {
    title: 'Inteligencia artificial y automatización',
    icon: '✦',
    groups: [
      { label: 'Integración de agentes y automatización', items: ['n8n', 'Agentes conversacionales', 'Automatización de flujos'] },
      { label: 'Desarrollo asistido por IA', items: ['Claude', 'OpenAI Codex'] },
    ],
  },
  {
    title: 'Análisis y diseño de software',
    icon: '◇',
    groups: [{ items: ['Levantamiento de requerimientos', 'Análisis funcional', 'Casos de uso', 'UML', 'Modelado de procesos', 'Reglas de negocio', 'Modelado de datos', 'Prototipado de interfaces'] }],
  },
  {
    title: 'Calidad de software',
    icon: '✓',
    groups: [{ label: 'Conocimientos formativos', items: ['Diseño de casos de prueba', 'Pruebas funcionales', 'Planificación de pruebas de integración', 'Criterios de aceptación', 'Reporte de defectos'] }],
  },
  {
    title: 'Herramientas y colaboración',
    icon: '↗',
    groups: [{ items: ['Git', 'GitHub', 'Visual Studio Code', 'Postman', 'Figma', 'StarUML', 'Trello'] }],
  },
]

export const professionalSkills = [
  'Liderazgo de equipos',
  'Pensamiento analítico',
  'Gestión de proyectos',
  'Resolución de problemas',
  'Trabajo colaborativo',
]
