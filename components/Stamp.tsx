export default function Stamp() {
  return (
    <div
      className="stamp-rotate animate-stamp pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 160 160"
        width="120"
        height="120"
        className="drop-shadow-[0_2px_0_rgba(0,0,0,0.25)]"
      >
        <circle
          cx="80"
          cy="80"
          r="74"
          fill="none"
          stroke="#C1584A"
          strokeWidth="3"
        />
        <circle
          cx="80"
          cy="80"
          r="64"
          fill="none"
          stroke="#C1584A"
          strokeWidth="1.5"
          strokeDasharray="2 4"
        />
        <path
          id="stampCircleTop"
          d="M 80 16 A 64 64 0 0 1 144 80"
          fill="none"
        />
        <text
          fill="#C1584A"
          fontFamily="var(--font-plex-mono), monospace"
          fontSize="10.5"
          letterSpacing="2"
        >
          <textPath href="#stampCircleTop" startOffset="2">
            LEGAJO PERSONAL
          </textPath>
        </text>
        <text
          x="80"
          y="72"
          textAnchor="middle"
          fill="#C1584A"
          fontFamily="var(--font-plex-mono), monospace"
          fontSize="15"
          fontWeight="600"
          letterSpacing="1"
        >
          VISTO
        </text>
        <text
          x="80"
          y="92"
          textAnchor="middle"
          fill="#C1584A"
          fontFamily="var(--font-plex-mono), monospace"
          fontSize="9"
        >
          SANTA FE, AR
        </text>
        <path
          id="stampCircleBottom"
          d="M 144 80 A 64 64 0 0 1 80 144"
          fill="none"
        />
      </svg>
    </div>
  );
}
