import Image from "next/image";
import type { PortfolioTab } from "./Header";

type HeroProps = {
  onNavigate: (tab: PortfolioTab) => void;
};

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="legajo"
      className="relative isolate overflow-hidden rounded-[2rem] border border-surfaceLine bg-surface px-6 py-12 sm:px-12 sm:py-16"
    >
      <div aria-hidden="true" className="hero-stripes absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full opacity-20 blur-[1px] sm:-right-8 sm:-top-24 sm:h-80 sm:w-80" />
      <div aria-hidden="true" className="absolute -bottom-36 -left-20 -z-10 h-72 w-72 rounded-full bg-brass/10 blur-3xl" />

      <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-10 sm:grid-cols-[1fr_auto]">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-brass/30 bg-brass/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-teal sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-brass shadow-[0_0_10px_#ED1C2E]" />
            Técnico Superior en Desarrollo de Software · Santa Fe, AR
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-tight text-paper sm:text-7xl">
            Mariano
            <br />
            <span className="text-brass">Arias.</span>
          </h1>
          <p className="mt-6 max-w-lg text-balance font-body text-base leading-relaxed text-paperDim sm:text-lg">
            Backend y desarrollo full stack, con foco en APIs y aplicaciones
            web y móviles. También trabajo en soluciones audiovisuales e IA.
            Siempre aprendiendo; siempre sabalero.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("proyectos")}
              className="rounded-full bg-brass px-6 py-3 font-mono text-xs font-medium uppercase tracking-wider text-white shadow-lg shadow-brass/20 transition duration-200 hover:-translate-y-1 hover:bg-teal"
            >
              Ver mis proyectos <span aria-hidden="true">↘</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contacto")}
              className="rounded-full border border-surfaceLine px-6 py-3 font-mono text-xs font-medium uppercase tracking-wider text-paper transition-colors hover:border-paper hover:bg-white/5"
            >
              Hablemos
            </button>
          </div>
          <div className="mt-9 flex items-center gap-6 border-t border-white/10 pt-5 font-mono text-[11px] text-paperDim">
            <a href="https://github.com/maariasGH" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-teal">
              GITHUB <span className="text-paper">16</span> REPOS
            </a>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brass" />
            <span>Técnico Superior · IES N.º 9233</span>
          </div>
        </div>

        <div className="relative flex flex-col items-center justify-self-center">
          <div className="animate-float relative h-48 w-48 rounded-[2rem] border border-white/15 bg-bg p-2 shadow-2xl shadow-black/50 sm:h-60 sm:w-60">
            <Image
              src="/profile.png"
              alt="Foto de perfil de Mariano Arias"
              fill
              sizes="(max-width: 640px) 192px, 240px"
              className="rounded-[1.55rem] object-cover"
              priority
            />
          </div>
          <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-inkDim">
            <span className="h-2 w-2 rounded-full bg-brass" />
            Ideas, código y pasión sabalera
          </div>
        </div>
      </div>
    </section>
  );
}
