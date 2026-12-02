import type { KeyboardEvent } from "react";
import { useRef } from "react";

export type PortfolioTab = "perfil" | "proyectos" | "stack" | "contacto";

const tabs: { id: PortfolioTab; label: string }[] = [
  { id: "perfil", label: "Perfil" },
  { id: "proyectos", label: "Proyectos" },
  { id: "stack", label: "Stack" },
  { id: "contacto", label: "Contacto" },
];

type HeaderProps = {
  activeTab: PortfolioTab;
  onSelectTab: (tab: PortfolioTab) => void;
};

export default function Header({ activeTab, onSelectTab }: HeaderProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      onSelectTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <header className="sticky top-0 z-50 flex justify-center px-4 pb-3 pt-4 sm:px-8">
      <nav
        aria-label="Secciones del portfolio"
        className="flex w-full max-w-5xl items-center justify-between gap-2 rounded-2xl border border-surfaceLine bg-bg/90 px-2 py-2 shadow-lg shadow-black/20 backdrop-blur-xl sm:px-4"
      >
        <a
          href="https://github.com/maariasGH"
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="Perfil de Mariano Arias en GitHub"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brass font-mono text-sm font-semibold text-white">
            M
          </span>
          <span className="hidden font-mono text-[10px] tracking-wide text-inkDim sm:inline">
            ~/mariano-arias
          </span>
        </a>
        <div
          role="tablist"
          aria-label="Contenido del portfolio"
          className="flex min-w-0 items-center gap-0.5 overflow-x-auto"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              onClick={() => onSelectTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`shrink-0 rounded-xl px-2.5 py-2 font-mono text-[10px] transition-colors sm:px-4 sm:text-xs ${
                activeTab === tab.id
                  ? "bg-brass text-white shadow-md shadow-brass/20"
                  : "text-paperDim hover:bg-white/5 hover:text-paper"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
