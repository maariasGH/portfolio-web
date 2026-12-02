export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="flex justify-center px-4 pb-8 pt-2 sm:px-8">
      <div className="flex w-full max-w-5xl items-center justify-between border-t border-surfaceLine pt-5 font-mono text-[10px] text-inkDim">
        <span>Hecho con <span className="text-brass">♥</span> en Santa Fe, Argentina · {year}</span>
        <a href="https://github.com/maariasGH" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
          @maariasGH ↗
        </a>
      </div>
    </footer>
  );
}
