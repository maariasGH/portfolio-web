const links = [
  { href: "#legajo", label: "Legajo" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex justify-center px-4 pt-4 sm:px-8">
      <nav
        aria-label="Navegación principal"
        className="flex w-full max-w-4xl items-center justify-between rounded-t-md border border-b-0 border-surfaceLine bg-surface/90 px-4 py-2 backdrop-blur"
      >
        <span className="font-mono text-xs tracking-widest text-brass">
          M. ARIAS
        </span>
        <ul className="flex gap-1 sm:gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="tab-cut inline-block rounded-t-sm bg-surfaceLine/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-paperDim transition-colors hover:bg-brass hover:text-ink sm:px-4 sm:text-xs"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
