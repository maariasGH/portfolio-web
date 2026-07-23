const EMAIL = "ariasmariano100@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/mariano-arias-8bba0021b/";
const GITHUB = "https://github.com/maariasGH";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="rounded-t-none border-x border-b border-surfaceLine bg-bg px-6 py-16 sm:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
          Parte 4 · Notificaciones
        </p>
        <h2 className="mt-3 font-display text-2xl italic text-paper sm:text-3xl">
          Contacto
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-paperDim">
          ¿Querés sumar a tu equipo o proponerme un proyecto? Escribime.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-sm bg-brass px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-ink transition-transform hover:-translate-y-0.5"
          >
            Enviar email
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-surfaceLine px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-paper transition-colors hover:border-teal hover:text-teal"
          >
            GitHub
          </a>
          {LINKEDIN && (
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-surfaceLine px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-paper transition-colors hover:border-teal hover:text-teal"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
