import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#12161D",
        surface: "#1B212C",
        surfaceLine: "#2A3242",
        paper: "#EDE8DC",
        paperDim: "#E1DACB",
        ink: "#1E2530",
        inkDim: "#4B5568",
        brass: "#C79A4B",
        brassDim: "#8E7038",
        teal: "#4C9F98",
        alert: "#C1584A",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-plex-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(237,232,220,0.035) 1px, transparent 0)",
      },
      backgroundSize: {
        grain: "22px 22px",
      },
    },
  },
  plugins: [],
};

export default config;
