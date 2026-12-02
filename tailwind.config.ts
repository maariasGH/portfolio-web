import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#101012",
        surface: "#19191D",
        surfaceLine: "#34343A",
        paper: "#F5F1E9",
        paperDim: "#C9C5C0",
        ink: "#101012",
        inkDim: "#858188",
        brass: "#ED1C2E",
        brassDim: "#A81220",
        teal: "#FF6672",
        alert: "#ED1C2E",
      },
      fontFamily: {
        display: ["var(--font-plex-mono)", "monospace"],
        body: ["var(--font-plex-mono)", "monospace"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.055) 1px, transparent 0)",
      },
      backgroundSize: {
        grain: "22px 22px",
      },
    },
  },
  plugins: [],
};

export default config;
