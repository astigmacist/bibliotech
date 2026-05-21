import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#f8fbff",
        glass: "rgba(255, 255, 255, 0.82)",
        cyanGlow: "#0ea5e9",
        solar: "#0f766e",
        plasma: "#7c3aed",
        mint: "#10b981"
      },
      boxShadow: {
        hologram: "0 18px 42px rgba(14, 165, 233, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
