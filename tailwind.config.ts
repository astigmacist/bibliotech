import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0d1113",
        glass: "rgba(18, 27, 29, 0.72)",
        cyanGlow: "#7dfdf2",
        solar: "#ffd166",
        plasma: "#ff79d8",
        mint: "#8af9b6"
      },
      boxShadow: {
        hologram: "0 0 48px rgba(125, 253, 242, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
