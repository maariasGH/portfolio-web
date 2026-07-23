# Mi Portfolio — Mariano Arias

Portfolio personal hecho con Next.js (App Router), React y Tailwind CSS,
con una estética de "legajo / expediente" inspirada en el proyecto SGPA
(Sistema de Gestión y Publicación de Audiencias del Poder Judicial de Santa Fe) en desarrollo para el Proyecto final de la Carrera.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

## Estructura

- `app/` — layout y página principal (App Router de Next.js)
- `components/` — Header, Hero, About, Projects, Skills, Contact, Footer
- `data/projects.ts` — la lista de proyectos que se muestra en la sección "Proyectos"
- `public/profile.png` — mi foto

## Deploy

La forma más simple es [Vercel](https://vercel.com): conectás el repo de
GitHub y se despliega solo en cada push, sin configuración adicional.
