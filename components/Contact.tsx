const EMAIL = "ariasmariano100@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/mariano-arias-8bba0021b/";
const GITHUB = "https://github.com/maariasGH";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="px-6 py-8 sm:px-10 sm:py-10"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-7 rounded-2xl border border-brass/30 bg-gradient-to-br from-brass/10 via-surface to-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="terminal-caret font-mono text-[10px] uppercase tracking-[0.22em] text-teal">
            ~/contacto $ ./say-hello.sh
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-paper sm:text-3xl">
            ¿Hablamos de tu próximo proyecto?
          </h2>
          <p className="mt-3 max-w-lg leading-relaxed text-paperDim">
            ¿Tenés una idea, un proyecto o una oportunidad? Me encantaría
            conocerla. ¡Escribime!
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-brass px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-wider text-white shadow-lg shadow-brass/20 transition duration-200 hover:-translate-y-1 hover:bg-teal"
          >
            Escribime ↗
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-surfaceLine px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-paper transition-colors hover:border-paper"
          >
            GitHub
          </a>
          {LINKEDIN && (
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-surfaceLine px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-paper transition-colors hover:border-paper"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
