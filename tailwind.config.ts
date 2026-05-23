import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "rgb(var(--color-brand-red) / <alpha-value>)",
          dark: "rgb(var(--color-brand-dark) / <alpha-value>)",
          charcoal: "rgb(var(--color-brand-charcoal) / <alpha-value>)",
          surface: "rgb(var(--color-brand-surface) / <alpha-value>)",
          line: "rgb(var(--color-brand-line) / <alpha-value>)",
        },
      },
      boxShadow: {
        premium: "0 20px 70px rgb(0 0 0 / 0.35)",
        glow: "0 0 45px rgb(220 38 38 / 0.18)",
      },
      backgroundImage: {
        "radial-red": "radial-gradient(circle at top right, rgb(220 38 38 / 0.20), transparent 35%)",
        "surface-gradient": "linear-gradient(145deg, rgb(24 24 27 / 0.92), rgb(8 8 10 / 0.98))",
      },
    },
  },
  plugins: [],
};

export default config;
