# Portfolio — Mariano Arias

Portfolio personal hecho con Next.js (App Router), React y Tailwind CSS,
con una estética de "legajo / expediente" inspirada en el proyecto SGPA
(Sistema de Gestión y Publicación de Audiencias del Poder Judicial de Santa Fe).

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
- `public/profile.png` — tu foto de perfil

## Antes de publicarlo

1. **Completá tus datos de contacto** en `components/Contact.tsx`:
   - `EMAIL`: tu email real
   - `LINKEDIN`: el link a tu perfil (si tenés uno; si lo dejás vacío, no se muestra el botón)

2. **Completá las descripciones que faltan** en `data/projects.ts`:
   - `Qué Falta` y `Ta Listo` no tenían descripción en GitHub, así que dejé
     una nota "(completar)" en el resumen — reemplazala por una línea real
     sobre qué hace cada proyecto.

3. **Revisá los proyectos incluidos**: tomé los 6 repositorios que GitHub
   mostraba como "populares" en tu perfil (de un total de 12). Si querés
   sumar o sacar alguno, es un objeto más (o menos) en el array de
   `data/projects.ts`.

## Deploy

La forma más simple es [Vercel](https://vercel.com): conectás el repo de
GitHub y se despliega solo en cada push, sin configuración adicional.
