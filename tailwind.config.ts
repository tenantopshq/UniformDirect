import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101C2E",
        navy: "#17365D",
        teal: "#2D6F73",
        sand: "#C9975B",
        ivory: "#F7F5F0",
        slate: "#526071",
        line: "#E3DFD5",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-instrument)", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.6s ease-out both",
      },
      backgroundImage: {
        weave:
          "linear-gradient(45deg, rgba(16,28,46,0.035) 25%, transparent 25%, transparent 75%, rgba(16,28,46,0.035) 75%), linear-gradient(45deg, rgba(16,28,46,0.035) 25%, transparent 25%, transparent 75%, rgba(16,28,46,0.035) 75%)",
      },
    },
  },
  plugins: [],
};
export default config;
