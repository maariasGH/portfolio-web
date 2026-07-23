import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="proyectos"
      className="border-x border-surfaceLine bg-bg px-6 py-16 sm:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
          Parte 2 · Proyectos Destacados
        </p>
        <h2 className="mt-3 font-display text-2xl italic text-paper sm:text-3xl">
          Proyectos
        </h2>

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
      </div>
    </section>
  );
}
