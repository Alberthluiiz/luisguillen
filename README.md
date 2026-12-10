# Luis Guillén · Portafolio

Portafolio profesional de **Luis Guillén** (**AlberthLuiiz**), Tecnólogo Superior en Desarrollo de Software.

Hecho con **React 19 + Vite**, CSS propio con variables y sin librerías de interfaz.
Publicado en Netlify: https://guillenluis-landingpage.netlify.app/

## Cómo arrancarlo

```bash
npm install       # solo la primera vez
npm run dev       # desarrollo → http://localhost:5173
npm run build     # compila a la carpeta dist/
npm run preview   # prueba la versión compilada → http://localhost:4173
```

## Estructura

```text
public/
├── favicon/          Iconos de la pestaña y del celular
├── logos/            Logos originales (luis-guillen/ y simbolo/, en SVG y PNG)
├── images/           Imagen para redes (og-image.jpg) y tu CV
├── 404.html          Página para rutas que no existen
└── robots.txt, sitemap.xml, site.webmanifest
src/
├── components/
│   ├── layout/       Header, Footer y fondo decorativo
│   ├── sections/     Hero, Sobre mí, Habilidades, Proyectos, Formación, Contacto
│   └── ui/           Piezas reutilizables: Button, Icon, SectionHeading, TagList, BrandSymbol
├── data/             ← EL CONTENIDO SE EDITA AQUÍ
├── hooks/            Lógica reutilizable (sección activa, animaciones, scroll)
├── styles/           tokens.css (colores, fuentes, medidas) y base.css
├── utils/
├── App.jsx
└── main.jsx
```

## Cómo actualizar el contenido (sin tocar componentes)

| Quiero… | Archivo |
|---|---|
| Cambiar correo, enlaces o agregar LinkedIn | `src/data/site.js` |
| Agregar un proyecto | `src/data/projects.js` (copia el molde del comentario) |
| Agregar una habilidad | `src/data/skills.js` |
| Agregar un curso, certificación o experiencia | `src/data/education.js` |
| Cambiar colores o tipografías | `src/styles/tokens.css` |

**CV:** guarda tu PDF como `public/images/cv-luis-guillen.pdf`. El botón «Descargar CV»
aparece solo cuando ese archivo existe.

**Captura de un proyecto:** guarda la imagen en `public/images/projects/` (WebP, 1280×720)
y ponla en el campo `image` del proyecto. Si no hay captura, se usa una ilustración.

## Formulario de contacto

Usa **Netlify Forms** (sin servidor propio). El formulario oculto de `index.html` registra
el formulario `contacto` al desplegar. Los mensajes aparecen en Netlify → *Forms*, y desde
ahí se activan los avisos por correo. En local (`npm run dev`) el envío no funciona y la
página ofrece el correo directo como alternativa.
