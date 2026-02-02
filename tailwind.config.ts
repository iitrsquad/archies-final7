import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF7A18",
          dark: "#E85A2A",
          light: "#FF9A4D",
        },
        secondary: {
          DEFAULT: "#FF65B2",
          dark: "#E34C9A",
          light: "#FF8CCB",
        },
        violet: {
          DEFAULT: "#A855F7",
          light: "#C084FC",
        },
        dark: {
          DEFAULT: "#0A0A0A",
          lighter: "#1A1A1A",
          card: "#121212",
        },
        foreground: "rgb(var(--foreground) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
export default config;
