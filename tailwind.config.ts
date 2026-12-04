import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep teal — the clinic's primary colour (warm stone + brass accents).
        teal: {
          50: "#edf5f3",
          100: "#d6e8e4",
          200: "#aed0c9",
          300: "#7fb3aa",
          400: "#52958a",
          500: "#35796f",
          600: "#256055",
          700: "#1c4a41",
          800: "#12332e",
          900: "#0a2420",
        },
        // Brass — the accent (buttons, highlights).
        brass: {
          DEFAULT: "#b8862e",
          dark: "#96691f",
          light: "#f6ecd2",
        },
        ivory: "#f7f4ee",
        sand: "#eee8db",
        gold: "#d99a26",
        ink: "#182220",
        muted: "#576460",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", '"Times New Roman"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
