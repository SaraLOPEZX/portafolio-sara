import portrait from '../assets/profile/sara-perfil.jpg.webp'

export const profile = {
  name: 'Sara Londoño López',
  role: 'Desarrolladora de software junior',
  location: 'Sabaneta, Antioquia, Colombia',
  email: 'saraandlopez20@gmail.com',
  phone: '+57 320 442 1232',
  portrait,
  cv: '/Sara_Londono_Lopez_Desarrolladora_Junior.pdf',
  linkedin: 'https://www.linkedin.com/in/sara-l%C3%B3pez-3508a6225',
  github: 'https://github.com/SaraLOPEZX',
  availability: 'Disponibilidad inmediata',
  value: 'Transformo necesidades en soluciones digitales funcionales, intuitivas y centradas en las personas.',
  introduction: 'Cuento con experiencia en desarrollo web empresarial, automatización con inteligencia artificial, análisis de requerimientos y bases de datos. Actualmente curso la etapa productiva de Análisis y Desarrollo de Software del SENA.',
  credentials: ['Inglés B1 certificado', 'Talento Tech – MinTIC'],
  contact: 'Me interesa participar en proyectos donde pueda aportar mis capacidades de análisis, desarrollo de software, organización y trabajo colaborativo, mientras continúo fortaleciendo mis conocimientos profesionales.',
}

export const sections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'formacion', label: 'Formación' },
  { id: 'contacto', label: 'Contacto' },
]

export const about = [
  'Me gusta comprender primero el problema antes de comenzar a desarrollar una solución. Mi formación en Análisis y Desarrollo de Software en el SENA me ha permitido fortalecer habilidades de pensamiento lógico, análisis de requerimientos, modelado de procesos y desarrollo de aplicaciones.',
  'Complementé mi formación con un bootcamp de programación en Talento Tech, donde asumí el liderazgo de un equipo de trabajo y participé en la construcción de una plataforma web sobre energías renovables. Esta experiencia me permitió fortalecer mis habilidades de organización, trabajo colaborativo, desarrollo frontend y estructuración de bases de datos, además de participar en un proyecto que incorporó inteligencia artificial.',
  'Me interesa participar en las diferentes etapas del ciclo de vida del software, desde la identificación de necesidades y la planificación de una solución hasta su construcción y validación. Disfruto organizar ideas, comprender procesos y encontrar maneras de utilizar la tecnología para resolver problemas reales.',
]

export const pillars = [
  ['Análisis y pensamiento lógico', 'Comprensión de necesidades, definición de requerimientos, reglas de negocio y estructuración de soluciones.'],
  ['Desarrollo de software', 'Construcción de interfaces web, organización de funcionalidades y participación en el diseño de bases de datos.'],
  ['Liderazgo y colaboración', 'Organización del trabajo en equipo, seguimiento de actividades y gestión de tareas mediante herramientas colaborativas.'],
  ['Calidad e innovación', 'Diseño de estrategias de prueba, identificación de riesgos e interés en la integración de inteligencia artificial y automatizaciones.'],
]

export const skillGroups = [
  {
    title: 'Desarrollo de software',
    icon: '⌘',
    description: 'Construcción de interfaces y funcionalidades web.',
    skills: ['Java', 'Python', 'HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'C# (conocimiento complementario)', 'Diseño responsive'],
  },
  {
    title: 'Backend y datos',
    icon: '▤',
    description: 'Integración de servicios y estructuración de información.',
    skills: ['Node.js', 'Express', 'Integración de API', 'Fundamentos de API REST', 'SQL', 'PostgreSQL', 'MongoDB', 'Supabase', 'Modelado de datos'],
  },
  {
    title: 'Inteligencia artificial y automatización',
    icon: '✦',
    description: 'Integración de asistentes inteligentes y automatización de procesos.',
    groups: [
      { label: 'Automatización e integración', skills: ['n8n', 'Agentes conversacionales', 'Automatización de flujos', 'Integración de asistentes de IA'] },
      { label: 'Desarrollo asistido por IA', skills: ['Claude', 'OpenAI Codex'] },
    ],
  },
  {
    title: 'Análisis y diseño',
    icon: '◇',
    description: 'Transformación de necesidades en soluciones funcionales.',
    skills: ['Levantamiento de requerimientos', 'Análisis funcional', 'Casos de uso', 'Diagramas UML', 'Modelado de procesos', 'Reglas de negocio', 'Prototipado de interfaces'],
  },
  {
    title: 'Calidad de software',
    icon: '✓',
    description: 'Validación funcional y cumplimiento de requerimientos.',
    note: 'Conocimientos y práctica formativa',
    skills: ['Diseño de casos de prueba', 'Pruebas funcionales', 'Planificación de pruebas de integración', 'Criterios de aceptación', 'Reporte de defectos', 'Identificación de riesgos'],
  },
  {
    title: 'Gestión y herramientas',
    icon: '↗',
    description: 'Colaboración, organización y seguimiento del desarrollo.',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Postman', 'Figma', 'StarUML', 'Trello', 'Liderazgo de equipos', 'Gestión de tareas', 'Trabajo colaborativo'],
  },
]

export const strengths = ['Java', 'Python', 'HTML', 'CSS', 'Análisis funcional', 'Liderazgo de equipos']

export const process = [
  { title: 'Comprender el problema', category: 'Descubrimiento', icon: '◎', description: 'Identifico las necesidades de los usuarios, el contexto y los objetivos de la solución.' },
  { title: 'Definir los requerimientos', category: 'Análisis funcional', icon: '≡', description: 'Organizo funcionalidades, reglas de negocio, casos de uso y alcance.' },
  { title: 'Diseñar la solución', category: 'Diseño funcional', icon: '◇', description: 'Modelo los datos, estructuro procesos y prototipo las interfaces.' },
  { title: 'Construir e integrar', category: 'Implementación', icon: '⌘', description: 'Desarrollo funcionalidades, conecto servicios y utilizo herramientas de automatización cuando aportan valor.' },
  { title: 'Validar y mejorar', category: 'Calidad y mejora continua', icon: '✓', description: 'Compruebo los requerimientos, identifico errores y aplico mejoras a partir de los resultados.' },
]

export const experiences = [
  {
    "company": "Blue Components",
    "role": "Desarrollo web y automatización",
    "type": "Experiencia laboral",
    "period": "Mayo–agosto de 2025",
    "description": "Participé en el desarrollo de soluciones web empresariales y automatización de procesos digitales, contribuyendo a la construcción de interfaces, implementación de contenidos e integración de herramientas de inteligencia artificial orientadas a las necesidades del negocio.",
    "contributions": [
      "Participé en el desarrollo del sitio web corporativo de Comsys de Colombia.",
      "Estructuré y maqueté interfaces web e implementé contenidos digitales.",
      "Colaboré en soluciones web orientadas a necesidades empresariales.",
      "Desarrollé un bot conversacional para WhatsApp con n8n e inteligencia artificial.",
      "Construí flujos automatizados de atención e integré herramientas de automatización con canales de comunicación digital."
    ],
    "skills": [
      "Desarrollo web",
      "Maquetación",
      "Automatización de procesos",
      "n8n",
      "Inteligencia artificial",
      "Integración de servicios"
    ]
  },
  {
    "company": "Talento Tech – MinTIC",
    "role": "Liderazgo de equipo y desarrollo de software",
    "type": "Experiencia técnica formativa",
    "period": "2025",
    "projectSlug": "energias-renovables",
    "description": "Lideré un equipo de desarrollo durante el Bootcamp de Programación Nivel Básico de Talento Tech, participando en la construcción de una plataforma educativa sobre energías renovables con un asistente conversacional integrado mediante n8n.",
    "contributions": [
      "Lideré y coordiné el equipo de desarrollo.",
      "Organicé, distribuí y di seguimiento a las actividades en Trello.",
      "Participé en la construcción del frontend y en la estructuración y construcción de la base de datos.",
      "Colaboré en la integración del asistente conversacional y en la automatización de consultas mediante n8n.",
      "Trabajé con el equipo durante las etapas de construcción del proyecto."
    ],
    "training": "Bootcamp de Programación Nivel Básico · 159 horas · Certificación expedida el 1 de agosto de 2025.",
    "skills": [
      "Liderazgo",
      "Desarrollo web",
      "Bases de datos",
      "Trello",
      "n8n",
      "Inteligencia artificial",
      "Gestión de proyectos"
    ]
  },
  {
    "company": "SENA – EPS EGCM",
    "role": "Análisis y desarrollo de software",
    "type": "Experiencia técnica académica",
    "projectSlug": "eps-egcm",
    "description": "Participé en el análisis, diseño y desarrollo de una solución tecnológica orientada a la gestión de citas médicas, información de pacientes y consulta de resultados, aplicando conocimientos adquiridos durante mi formación en Análisis y Desarrollo de Software.",
    "contributions": [
      "Levanté y analicé requerimientos funcionales y contribuí a definir y organizar las funcionalidades.",
      "Participé en el diseño y estructuración de la solución y en el modelado de datos.",
      "Colaboré en la implementación de componentes backend, conexión a bases de datos e integración de API.",
      "Colaboré durante las diferentes etapas del ciclo de desarrollo de software."
    ],
    "skills": [
      "Análisis funcional",
      "Modelado de datos",
      "Desarrollo backend",
      "Integración de API"
    ]
  }
]

export const languages = 'Español nativo · Inglés B1 certificado por el SENA'

export const education = [
  {
    institution: 'Servicio Nacional de Aprendizaje · SENA',
    title: 'Tecnología en Análisis y Desarrollo de Software (ADSO)',
    status: 'Etapa productiva',
    period: 'Noviembre de 2024–actualidad · Etapa lectiva finalizada · Próxima a titulación',
    description: 'Formación orientada al análisis, diseño, desarrollo y validación de soluciones de software, con énfasis en la comprensión de requerimientos, modelado de procesos, construcción de aplicaciones y calidad de software.',
    skills: ['Análisis de requerimientos', 'Modelado UML', 'Desarrollo de software', 'Bases de datos', 'Pruebas de software'],
  },
  {
    institution: 'Talento Tech · MinTIC',
    title: 'Bootcamp de Programación Nivel Básico',
    status: 'Finalizado y certificado',
    period: '159 horas · Certificado el 1 de agosto de 2025',
    description: 'Formación complementaria en programación y desarrollo de soluciones tecnológicas, con participación en un proyecto colaborativo sobre energías renovables e integración de inteligencia artificial.',
    skills: ['Liderazgo de equipo', 'Gestión de actividades con Trello', 'Desarrollo frontend', 'Apoyo en bases de datos', 'Proyecto con agente de IA en n8n'],
  },
]
