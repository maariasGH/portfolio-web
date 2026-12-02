# Portfolio — Mariano Arias

Portfolio personal de Mariano Arias, **Técnico Superior en Desarrollo de
Software**, egresado del IES N.º 9233 de Santa Fe, Argentina. Presenta una
selección de proyectos académicos y personales, mi perfil profesional y las
tecnologías con las que trabajo.

El diseño combina una paleta rojinegra inspirada en Colón con una interfaz de
terminal: tipografía monoespaciada, comandos decorativos, pestañas y
animaciones sutiles.

## Contenido

- [Perfil](#perfil)
- [Proyectos destacados](#proyectos-destacados)
- [Tecnologías](#tecnologías)
- [Experiencia de uso](#experiencia-de-uso)
- [Tecnologías del portfolio](#tecnologías-del-portfolio)
- [Ejecución local](#ejecución-local)
- [Estructura](#estructura)
- [Actualización del contenido](#actualización-del-contenido)
- [Deploy](#deploy)
- [Contacto](#contacto)

## Perfil

Soy Técnico Superior en Desarrollo de Software, con interés en backend y
desarrollo full stack. Trabajo en APIs REST y aplicaciones web y móviles,
priorizando código claro y documentado.

También trabajo como freelance en soluciones audiovisuales e inteligencia
artificial: generación de contenido multimedia, edición y postproducción de
video.

**Idiomas:** español nativo, inglés B2, portugués intermedio, francés e
italiano básicos.

## Proyectos destacados

### SGPA — Sistema de Gestión y Publicación de Audiencias

[Ver repositorio](https://github.com/maariasGH/SGPA--Sistema-de-Gestion-de-Audiencias--Santa-Fe-y-Rosario)

Plataforma web académica para programar, publicar y controlar audiencias del
Poder Judicial de Santa Fe, unificando los distritos de Santa Fe y Rosario.
Proyecto de Práctica Profesionalizante 2 del IES N.º 9233, realizado en un
equipo de tres personas. Los requisitos se formalizaron en 13 casos de uso.

- Arquitectura con frontend React, API Gateway y seis microservicios.
- Servicios backend en Node.js 20 y Express 5.
- PostgreSQL 16 con un schema por servicio; ejecución con Docker Compose.
- Validación de superposiciones de salas, jueces y fiscales, y acceso de
  operadores restringido por distrito.
- Auditoría de cambios, estadísticas de gestión y exportación a Excel.
- Medidas de seguridad que incluyen JWT, bcrypt, rate limiting y enlaces
  firmados para acceder a grabaciones.
- Pruebas con Jest, `node:test` y Testing Library.

### Sistema RDAM

[Repositorio integral](https://github.com/maariasGH/Sistema-RDAM-Completo---Back-Front-Pasarela)
· [Backend](https://github.com/maariasGH/rdam-back)
· [Frontend](https://github.com/maariasGH/rdam-front)

Sistema de Gestión de Trámites de Deudores Alimentarios, desarrollado durante
el Campus de Verano de I2T. El backend usa Python, FastAPI, PostgreSQL y Docker;
el frontend usa React, Vite y Axios, con integración de Google reCAPTCHA.

### BubuTech — Subastas gamer

[Ver repositorio](https://github.com/maariasGH/pp1)

Sitio de compra y venta de componentes y periféricos gamer para PC, desarrollado
como proyecto de Práctica Profesionalizante 1 con PHP y Symfony.

### Cuándo Lavo

[Ver repositorio del backend](https://github.com/maariasGH/Backend---Cuando-Lavo)

Aplicación Android desarrollada con Java y Room, con sincronización
online/offline. Este repositorio contiene el backend en Python y Flask, con
MySQL.

### Otros proyectos

- [Gestión de productos](https://github.com/maariasGH/proyec-ing) — proyecto
  final de Ingeniería de Software II, desarrollado con TypeScript.
- [Ta Listo](https://github.com/maariasGH/Ta-Listo) — aplicación Android para
  organizar tareas y recordatorios.
- [Ver todos mis repositorios](https://github.com/maariasGH?tab=repositories).

## Tecnologías

Las tecnologías destacadas en mis proyectos incluyen:

- **Lenguajes:** TypeScript, JavaScript, Python, Java, PHP y SQL.
- **Frontend:** React, Vite, Next.js, HTML y CSS.
- **Backend:** Node.js, Express, FastAPI, Flask y Symfony.
- **Bases de datos:** PostgreSQL, MySQL y SQLite.
- **Herramientas y calidad:** Docker, Git, Jest, Testing Library y ESLint.
- **Desarrollo móvil:** Android, Java y Room.

## Experiencia de uso

- Navegación por pestañas: **Perfil**, **Proyectos**, **Stack** y **Contacto**;
  muestra un panel a la vez.
- Controles de pestañas accesibles con teclado: flechas izquierda/derecha,
  `Home` y `End`.
- Diseño adaptable a escritorio y dispositivos móviles.
- Animaciones sutiles y compatibilidad con la preferencia del sistema para
  reducir movimiento.
- Enlaces directos al perfil de GitHub, los repositorios, LinkedIn y correo.

## Tecnologías del portfolio

- [Next.js 16](https://nextjs.org/) con App Router
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), cargada con
  `next/font`

## Ejecución local

**Requisitos:** Node.js 20.9 o posterior y npm.

```bash
git clone https://github.com/maariasGH/portfolio-web.git
cd portfolio-web
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Next.js puede elegir otro
puerto si el 3000 ya está ocupado.

### Comandos disponibles

```bash
npm run dev     # Servidor local con recarga automática
npm run build   # Compilación de producción y comprobación de TypeScript
npm start       # Inicia la compilación de producción (ejecutar build antes)
```

El portfolio no necesita variables de entorno ni una conexión a base de datos.

## Estructura

```text
app/
  globals.css       Estilos globales, colores y animaciones
  layout.tsx        Fuentes, metadata y layout raíz
  page.tsx          Página principal
components/
  About.tsx         Perfil, experiencia e idiomas
  Contact.tsx       Enlaces de contacto
  Footer.tsx        Pie de página
  Header.tsx        Navegación accesible por pestañas
  Hero.tsx          Presentación principal
  PortfolioShell.tsx Estado de pestaña activa y composición de la página
  ProjectCard.tsx   Tarjeta reutilizable de proyecto
  Projects.tsx      Selección de proyectos
  Skills.tsx        Tecnologías y áreas de trabajo
data/
  projects.ts       Contenido tipado de los proyectos
public/
  profile.png       Imagen del perfil
next.config.js      Configuración de Next.js
tailwind.config.ts  Tema y rutas de contenido de Tailwind CSS
tsconfig.json       Configuración de TypeScript
package.json        Dependencias y comandos npm
package-lock.json   Versiones bloqueadas de dependencias
```

## Actualización del contenido

La información del portfolio está escrita en el repositorio y no se obtiene
desde la API de GitHub en tiempo de ejecución.

- Edita `data/projects.ts` para añadir o actualizar proyectos, enlaces,
  descripciones, destacados y tecnologías.
- Edita `components/About.tsx` para actualizar la biografía, experiencia e
  idiomas.
- Edita `components/Skills.tsx` para modificar los grupos de tecnologías.
- Edita `components/Contact.tsx` para cambiar los datos y enlaces de contacto.
- Reemplaza `public/profile.png` para actualizar la foto de perfil.

## Deploy

Se puede desplegar en [Vercel](https://vercel.com) conectando el repositorio de
GitHub. La configuración actual no requiere variables de entorno.

## Contacto

- **GitHub:** [@maariasGH](https://github.com/maariasGH)
- **Email:** [ariasmariano100@gmail.com](mailto:ariasmariano100@gmail.com)
- **LinkedIn:** [Mariano Arias](https://www.linkedin.com/in/mariano-arias-8bba0021b/)
