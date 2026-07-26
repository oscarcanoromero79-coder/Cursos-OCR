import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A1929",
        surface: "#132C44",
        surface2: "#0F2438",
        line: "#8FB8D8",
        paper: "#EAF2F8",
        muted: "#7C9BB5",
        amber: "#FFB020",
        cyan: "#4FD1E8",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
