import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="proyectos" className="px-6 py-8 sm:px-10 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="terminal-caret font-mono text-[10px] uppercase tracking-[0.22em] text-teal">
              ~/proyectos $ ls -la
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-paper sm:text-3xl">
              Proyectos destacados<span className="text-brass">.</span>
            </h2>
          </div>
          <a
            href="https://github.com/maariasGH?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-wider text-paperDim transition-colors hover:text-teal"
          >
            Ver repositorios ↗
          </a>
        </div>

        {featured && (
          <div className="mt-6">
            <ProjectCard project={featured} />
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.exp} project={project} />
          ))}
        </div>
        <p className="mt-6 font-mono text-[10px] leading-relaxed text-inkDim">
          Proyectos académicos y personales · código y detalles en GitHub.
        </p>
      </div>
    </section>
  );
}
