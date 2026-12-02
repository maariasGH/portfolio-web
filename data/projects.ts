export type Project = {
  exp: string;
  title: string;
  role: string;
  summary: string;
  tags: string[];
  highlights?: string[];
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    exp: "01 / PROYECTO DESTACADO",
    title: "SGPA — Sistema de Gestión y Publicación de Audiencias",
    role: "Práctica Profesionalizante 2 · IES N.º 9233",
    summary:
      "Plataforma web para programar, publicar y controlar audiencias del Poder Judicial de Santa Fe, unificando los distritos de Santa Fe y Rosario. Ayuda a evitar superposiciones y aporta auditoría y estadísticas para la gestión.",
    highlights: [
      "Frontend React · API Gateway · 6 microservicios Node.js/Express",
      "PostgreSQL 16 con un schema por servicio · Docker Compose",
      "Control de superposiciones, acceso por distrito y auditoría",
      "JWT, contraseñas bcrypt, rate limiting y enlaces de video firmados",
      "Estadísticas y exportación a Excel · tests con Jest y node:test",
      "Proyecto en equipo de 3 · requisitos formalizados en 13 casos de uso",
    ],
    tags: [
      "Node.js 20",
      "Express 5",
      "React 19",
      "PostgreSQL 16",
      "Sequelize",
      "Docker Compose",
      "JWT",
      "Jest",
    ],
    href: "https://github.com/maariasGH/SGPA--Sistema-de-Gestion-de-Audiencias--Santa-Fe-y-Rosario",
    featured: true,
  },
  {
    exp: "02 / FULL STACK",
    title: "Sistema RDAM",
    role: "Campus de Verano · I2T",
    summary:
      "Sistema de Gestión de Trámites de Deudores Alimentarios. El backend usa FastAPI, PostgreSQL y Docker; el frontend está construido con React, Vite y Axios.",
    tags: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Vite",
      "Docker",
      "Google reCAPTCHA",
    ],
    href: "https://github.com/maariasGH/Sistema-RDAM-Completo---Back-Front-Pasarela",
  },
  {
    exp: "03 / TYPESCRIPT",
    title: "Gestión de productos",
    role: "Ingeniería de Software II · Proyecto final",
    summary:
      "Proyecto final de la asignatura Ingeniería de Software II, enfocado en la gestión de productos.",
    tags: ["TypeScript"],
    href: "https://github.com/maariasGH/proyec-ing",
  },
  {
    exp: "04 / E-COMMERCE",
    title: "BubuTech — Subastas gamer",
    role: "Práctica Profesionalizante 1",
    summary:
      "Sitio de compra y venta de componentes y periféricos gamer para PC, desarrollado como proyecto final de la práctica.",
    tags: ["PHP", "Symfony", "HTML", "CSS"],
    href: "https://github.com/maariasGH/pp1",
  },
  {
    exp: "05 / PYTHON",
    title: "Cuándo Lavo",
    role: "Proyecto personal",
    summary:
      "Backend de una aplicación personal, construido con Flask y conectado a una base de datos.",
    tags: ["Python", "Flask"],
    href: "https://github.com/maariasGH/Backend---Cuando-Lavo",
  },
  {
    exp: "06 / ANDROID",
    title: "Ta Listo",
    role: "Programación II · Trabajo práctico",
    summary:
      "Aplicación Android para organizar tareas y recordatorios de estudio o trabajo.",
    tags: ["Java", "Android Studio"],
    href: "https://github.com/maariasGH/Ta-Listo",
  },
];
