const materias = [
  "Ingeniería de Software",
  "Redes y Comunicaciones",
  "Gestión de Proyectos de Software",
  "Ética y Responsabilidad Social",
];

export default function About() {
  return (
    <section className="border-x border-surfaceLine bg-bg px-6 py-16 sm:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
          Parte 1 · Historia
        </p>
        <h2 className="mt-3 font-display text-2xl italic text-paper sm:text-3xl">
          Sobre mí
        </h2>
        <p className="mt-5 max-w-2xl text-balance leading-relaxed text-paperDim">
          Curso la Tecnicatura Superior en Desarrollo de Software en el IES
          N.º 9233 (Santa Fe, Argentina). Mi formación combina ingeniería de
          software, redes, gestión de proyectos y ética profesional, y la
          aplico en proyectos de equipo como el desarrollo de un sistema de
          gestión de audiencias para el Poder Judicial de Santa Fe.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {materias.map((m) => (
            <li
              key={m}
              className="rounded-sm border border-surfaceLine bg-surface px-3 py-1.5 font-mono text-xs text-paperDim"
            >
              {m}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
