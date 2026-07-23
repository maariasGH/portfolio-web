export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="flex justify-center px-4 pb-8 pt-2 sm:px-8">
      <div className="flex w-full max-w-4xl items-center justify-between border-t border-surfaceLine pt-4 font-mono text-[11px] text-inkDim">
        <span>Santa Fe, Argentina · {year}</span>
      </div>
    </footer>
  );
}
