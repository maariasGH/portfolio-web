import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="legajo"
      className="relative overflow-hidden rounded-b-sm border border-t-0 border-surfaceLine bg-surface px-6 py-14 sm:px-12 sm:py-20"
    >
      <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-10 sm:grid-cols-[1fr_auto]">
        <div className="animate-rise">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
            Legajo N.º 001 · Desarrollo de Software
          </p>
          <h1 className="mt-4 font-display text-4xl italic leading-tight text-paper sm:text-6xl">
            Mariano Arias
          </h1>
          <p className="mt-5 max-w-lg text-balance font-body text-base leading-relaxed text-paperDim sm:text-lg">
            Estudiante de la Tecnicatura Superior en Desarrollo de Software
            (IES N.º 9233, Santa Fe). Trabajo en proyectos de software desde
            el relevamiento hasta la arquitectura, con foco en sistemas para
            organismos e instituciones.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="rounded-sm bg-brass px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-ink transition-transform hover:-translate-y-0.5"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-sm border border-surfaceLine px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-paper transition-colors hover:border-teal hover:text-teal"
            >
              Contactarme
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 justify-self-center">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-paper/90 shadow-lg sm:h-48 sm:w-48">
            <Image
              src="/profile.png"
              alt="Foto de perfil de Mariano Arias"
              fill
              sizes="192px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
