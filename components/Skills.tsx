const groups = [
  {
    label: "Lenguajes",
    items: ["TypeScript", "Python", "JavaScript", "PHP", "Java", "SQL"],
  },
  {
    label: "Herramientas",
    items: ["React", "FastAPI", "Flask", "Symfony", "PostgreSQL", "Git"],
  },
  {
    label: "Enfoque",
    items: ["Desarrollo full stack", "APIs REST", "Análisis de requisitos", "Trabajo en equipo"],
  },
];

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="px-6 py-8 sm:px-10 sm:py-10"
    >
      <div className="mx-auto max-w-4xl">
        <p className="terminal-caret font-mono text-[10px] uppercase tracking-[0.22em] text-teal">
          ~/stack $ cat toolkit.json
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-paper sm:text-3xl">
          Stack tecnológico<span className="text-brass">.</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {groups.map((group, index) => (
            <div key={group.label} className="rounded-2xl border border-surfaceLine bg-surface/60 p-5">
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-brass">
                0{index + 1} / <span className="text-brass">{group.label}</span>
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-paperDim before:mr-2 before:text-teal before:content-['↗']"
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
