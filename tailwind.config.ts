import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8B5CF6",
        secondary: "#A78BFA",
        cta: "#FBBF24",
        background: "#0F0F23",
        text: "#F8FAFC",
      },
      fontFamily: {
        orbitron: ["var(--font-orbitron)"],
        exo2: ["var(--font-exo2)"],
      },
    },
  },
  plugins: [],
};
export default config;
