export type Project = {
  exp: string; // expediente / docket number
  title: string;
  role: string;
  summary: string;
  tags: string[];
  href?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    exp: "EXP-001",
    title: "SGPA — Sistema de Gestión y Publicación de Audiencias",
    role: "Práctica Profesionalizante 2 · Trabajo en equipo final de Carrera",
    summary:
      "Sistema para el Poder Judicial de Santa Fe que gestiona y publica audiencias. Incluyó relevamiento con entrevistas, investigación de sistemas judiciales argentinos, 17 casos de uso en cuatro paquetes y el diseño de arquitectura: PostgreSQL 16, API Gateway sobre Express, JWT de corta duración y esquema de base de datos compartida.",
    tags: ["PostgreSQL", "Express", "Arquitectura", "Trabajo en equipo"],
    featured: true,
  },
  {
    exp: "EXP-002",
    title: "Sistema RDAM - Sistema de gestión de trámites de Deudores Alimentarios",
    role: "I2T - Proyecto de Campus de Verano",
    summary:
      "Repositorio del proyecto desarrollado en el Campus de Verano de la Empresa I2T en 2026.",
    tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker", "React","Vite","Axios","Gooogle ReCAPTCHA","JWT"],
    href: "https://github.com/maariasGH/Sistema-RDAM-Completo---Back-Front-Pasarela",
  },
  {
    exp: "EXP-003",
    title: "Aplicación de Gestión de Productos – Expo + TypeScript",
    role: "Ingeniería de Software II · Proyecto final de cátedra",
    summary:
      "Repositorio del proyecto final de la asignatura Ingeniería de Software II.",
    tags: ["TypeScript"],
    href: "https://github.com/maariasGH/proyec-ing",
  },
  {
    exp: "EXP-004",
    title: "BubuTech - Sitio de Subastas (Compra – Venta) de Componentes y Perifericos Gamer de PC ",
    role: "Práctica Profesionalizante 1",
    summary: "Repositorio del proyecto final de la asignatura Práctica Profesionalizante 1.",
    tags: ["PHP","HTML","CSS","Symfony"],
    href: "https://github.com/maariasGH/pp1",
  },
  {
    exp: "EXP-005",
    title: "Backend — Cuándo Lavo",
    role: "Proyecto personal",
    summary: "Servidor con Flask y base de datos.",
    tags: ["Python", "Flask"],
    href: "https://github.com/maariasGH/Backend---Cuando-Lavo",
  },
  {
    exp: "EXP-006",
    title: "Ta Listo",
    role: "Trabajo Practico 2 - Programacion II",
    summary: "Aplicación Android para la gestión de tareas y recordatorios de educacion o trabajo.",
    tags: ["Java", "Android Studio"],
    href: "https://github.com/maariasGH/Ta-Listo",
  },
];
