import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f5ff",
          100: "#ecebff",
          200: "#dcd6ff",
          300: "#c1b2ff",
          400: "#9b7eff",
          500: "#714aff",
          600: "#5c33ff",
          700: "#4724d6",
          800: "#341ca3",
          900: "#26157a"
        }
      },
      boxShadow: {
        "soft-lg": "0 20px 45px rgba(28, 25, 49, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
