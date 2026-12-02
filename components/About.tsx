const skills = [
  "Backend",
  "Desarrollo full stack",
  "APIs REST",
  "Aplicaciones web",
  "Aplicaciones móviles",
  "Código limpio y documentado",
];

const languages = [
  "Español · nativo",
  "Inglés · B2",
  "Portugués · medio",
  "Francés · básico",
  "Italiano · básico",
];

export default function About() {
  return (
    <section id="sobre-mi" className="px-6 py-8 sm:px-10 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <p className="terminal-caret font-mono text-[10px] uppercase tracking-[0.22em] text-teal">
          ~/perfil $ whoami
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-paper sm:text-3xl">
          Sobre mí<span className="text-brass">.</span>
        </h2>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-paperDim sm:text-base">
          Soy Mariano Arias y ya me recibí de{" "}
          <strong className="font-medium text-paper">
            Técnico Superior en Desarrollo de Software
          </strong>{" "}
          en el IES N.º 9233. Me apasiona el backend y el desarrollo
          full stack: construyo APIs REST y aplicaciones web y móviles con
          código limpio y bien documentado. Además, trabajo como freelance en
          soluciones audiovisuales e inteligencia artificial, desde la
          generación de contenido multimedia hasta la edición y postproducción
          de video.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-surfaceLine bg-bg/60 p-5">
            <h3 className="font-mono text-xs text-brass">
              <span className="text-inkDim">const</span> skills = [
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-surfaceLine px-3 py-1.5 font-mono text-[10px] text-paperDim"
                >
                  {skill}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-xs text-brass">];</p>
          </div>

          <div className="rounded-2xl border border-surfaceLine bg-bg/60 p-5">
            <h3 className="font-mono text-xs text-brass">
              <span className="text-inkDim">const</span> idiomas = [
            </h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-paperDim">
              {languages.map((language) => (
                <li key={language}>
                  <span className="mr-2 text-teal">&gt;</span>
                  {language}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-xs text-brass">];</p>
          </div>
        </div>
      </div>
    </section>
  );
}
