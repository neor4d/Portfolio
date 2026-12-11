# Portafolio · Anderson Delgado (Neor4D)

Sitio personal hecho con React, Vite y Tailwind CSS. Se publica en https://neor4d.github.io/Portfolio/

## Desarrollo

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # build de producción en /dist
npm run deploy   # build + publicación en la rama gh-pages
```

## Editar contenido

Todo el texto, los enlaces, los proyectos y la experiencia están en `src/data/content.js`.

- **Proyectos:** añade un objeto a `projects` y su captura en `src/assets/bg/`.
- **Experiencia:** añade entradas a `experience`. La sección aparece sola cuando hay al menos una.
- **CV:** copia el PDF a `public/cv.pdf` y pon `cvUrl` en `` `${import.meta.env.BASE_URL}cv.pdf` ``.

## Estructura

```
src/
  components/   Header, Footer, iconos y títulos de sección
  sections/     Hero, About, Experience, Services, Projects
  hooks/        Animación al hacer scroll y sección activa del menú
  data/         Contenido del sitio
```
