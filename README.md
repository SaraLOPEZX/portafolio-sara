# Portafolio de Sara Londoño López

Portafolio en español construido con React, JavaScript, Vite y Tailwind CSS.

## Ejecutar en local

Desde la carpeta `portfolio`, ejecuta en PowerShell:

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la dirección que indica Vite. Para revisar el código y generar la versión de producción, ejecuta `npm.cmd run lint` y `npm.cmd run build`.

## Organización

- `src/App.jsx` selecciona la vista principal o el caso de estudio según la ruta.
- `src/components` contiene las secciones, tarjetas, navegación y galería.
- `src/data/portfolio.js` contiene perfil, metodología, formación y habilidades.
- `src/data/projects.js` contiene los casos de estudio y sus referencias visuales. Cada caso usa una ruta `/proyectos/<slug>`.
- `src/index.css` contiene los tokens de diseño de Tailwind y los estilos compartidos.

Para servir el resultado de `dist` en un alojamiento estático, configura la redirección interna de las rutas de navegación a `index.html`. Para actualizar el CV, edita el HTML dentro de `cv/` y ejecuta `./cv/exportar.ps1` con Chrome o Edge instalado. El PDF se genera en `public/` y Vite lo copia a `dist/`. Usa únicamente evidencia visual revisada para las galerías.
