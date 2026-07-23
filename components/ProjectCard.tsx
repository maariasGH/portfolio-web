import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const Wrapper = project.href ? "a" : "div";
  const wrapperProps = project.href
    ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group flex flex-col gap-3 rounded-sm border p-5 transition-all ${
        project.featured
          ? "border-brass bg-paper text-ink shadow-[6px_6px_0_0_#2A3242]"
          : "border-surfaceLine bg-surface text-paper hover:border-teal"
      } ${project.href ? "cursor-pointer" : ""}`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`font-mono text-[11px] tracking-widest ${
            project.featured ? "text-brassDim" : "text-teal"
          }`}
        >
          {project.exp}
        </span>
        {project.href && (
          <span
            className={`font-mono text-[11px] opacity-60 transition-opacity group-hover:opacity-100 ${
              project.featured ? "text-ink" : "text-paperDim"
            }`}
          >
            ver repo →
          </span>
        )}
      </div>

      <h3
        className={`font-display text-lg leading-snug ${
          project.featured ? "text-ink" : "text-paper"
        }`}
      >
        {project.title}
      </h3>

      <p
        className={`font-mono text-[11px] uppercase tracking-wide ${
          project.featured ? "text-brassDim" : "text-inkDim"
        }`}
      >
        {project.role}
      </p>

      <p
        className={`text-sm leading-relaxed ${
          project.featured ? "text-ink/80" : "text-paperDim"
        }`}
      >
        {project.summary}
      </p>

      <ul className="mt-1 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] ${
              project.featured
                ? "border-brassDim/40 text-brassDim"
                : "border-surfaceLine text-paperDim"
            }`}
          >
            {tag}
          </li>
        ))}
      </ul>
    </Wrapper>
  );
}
