import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const Wrapper = project.href ? "a" : "div";
  const wrapperProps = project.href
    ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`project-card group flex flex-col gap-3 rounded-2xl border p-5 ${
        project.featured
          ? "border-brass/70 bg-gradient-to-br from-brass/15 via-surface to-surface text-paper shadow-[0_18px_50px_rgba(237,28,46,0.1)] hover:border-brass"
          : "border-surfaceLine bg-surface/70 text-paper hover:border-brass/60 hover:bg-surface"
      } ${project.href ? "cursor-pointer" : ""}`}
    >
      <div className="flex items-center justify-between">
        <span
          className="font-mono text-[10px] tracking-widest text-teal"
        >
          {project.exp}
        </span>
        {project.href && (
          <span className="font-mono text-[10px] text-paperDim opacity-60 transition-all group-hover:translate-x-1 group-hover:opacity-100">
            ↗
          </span>
        )}
      </div>

      <h3
        className={`font-display leading-snug text-paper ${
          project.featured ? "text-2xl sm:text-3xl" : "text-lg"
        }`}
      >
        {project.title}
      </h3>

      <p className="font-mono text-[10px] uppercase tracking-wide text-inkDim">
        {project.role}
      </p>

      <p className="text-sm leading-relaxed text-paperDim">
        {project.summary}
      </p>

      {project.highlights && (
        <ul className="mt-1 grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-2 text-xs leading-relaxed text-paperDim"
            >
              <span className="shrink-0 text-brass" aria-hidden="true">
                &gt;
              </span>
              {highlight}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-1 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-surfaceLine bg-bg/60 px-2.5 py-1 font-mono text-[9px] text-paperDim"
          >
            {tag}
          </li>
        ))}
      </ul>
    </Wrapper>
  );
}
