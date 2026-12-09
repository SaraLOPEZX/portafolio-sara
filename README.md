# Portafolio profesional de Sara Londoño López

Portafolio de desarrollo de software junior que reúne mi experiencia en desarrollo web y automatización, mi formación y los proyectos en los que he participado. Su objetivo es mostrar mis aportes técnicos y facilitar el contacto profesional.

## Tecnologías

React, JavaScript, Vite y Tailwind CSS. Oxlint se usa para revisar el código.

## Contenido y estado

- Experiencia laboral en Blue Components y experiencia técnica en Talento Tech y el SENA.
- Competencias agrupadas en seis áreas, formación académica e idiomas.
- Casos de estudio con rutas y galerías propias para EPS EGCM, Energías Renovables, TaskBoard y CRM Comercial.
- TaskBoard y CRM Comercial están en planeación. El portafolio está funcional y en actualización.
- Contacto y descarga de la hoja de vida junior en PDF.

## Ejecutar en local

Desde la raíz de este repositorio, con una versión de Node.js compatible con Vite:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre la dirección que Vite indique en la terminal. Para revisar el código, generar la compilación y previsualizarla:

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

## Estructura

- `src/components/` contiene las vistas, secciones y componentes reutilizables.
- `src/data/` centraliza el perfil, las competencias, la experiencia y los casos de estudio.
- `src/assets/` reúne las imágenes. `src/index.css` define el sistema visual.
- `public/` contiene el PDF público y el favicon.
- `cv/` conserva la fuente editable. Para regenerar el PDF ejecuta `./cv/exportar.ps1` en Windows con Chrome o Edge instalado.

## Publicación

El build se genera en `dist/`. Configura el alojamiento para servir `index.html` al abrir rutas de proyectos directamente y servir los archivos estáticos desde sus rutas. Añade aquí la URL del portafolio cuando esté publicada.

## Contacto profesional

- [Correo](mailto:saraandlopez20@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/sara-l%C3%B3pez-3508a6225)
- [GitHub](https://github.com/SaraLOPEZX)
