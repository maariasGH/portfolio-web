const groups = [
  {
    label: "Lenguajes",
    items: ["TypeScript", "Python", "PHP", "HTML/CSS", "Java", "SQL", "JavaScript"],
  },
  {
    label: "Backend y datos",
    items: ["Flask", "Express", "PostgreSQL", "JWT", "ORM", "API REST","FastAPI"],
  },
  {
    label: "Gestión y proceso",
    items: ["Relevamiento de requisitos", "Casos de uso", "Scrum", "WBS / CPM"],
  },
];

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="border-x border-surfaceLine bg-surface px-6 py-16 sm:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
          Parte 3 · Competencias
        </p>
        <h2 className="mt-3 font-display text-2xl italic text-paper sm:text-3xl">
          Habilidades
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="font-mono text-xs uppercase tracking-wider text-brass">
                {group.label}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-paperDim before:mr-2 before:text-teal before:content-['—']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
