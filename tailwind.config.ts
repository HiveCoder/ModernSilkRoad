import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "hsl(var(--surface))",
        foreground: "hsl(var(--foreground))",
        brand: {
          50: "#fdf6ea",
          100: "#f9e9cf",
          200: "#f4d39f",
          300: "#e9b96e",
          400: "#da9842",
          500: "#c87a2b",
          600: "#ac5f1f",
          700: "#8a491b",
          800: "#6f3b1a",
          900: "#5a3218"
        }
      },
      boxShadow: {
        soft: "0 14px 40px rgba(76, 43, 13, 0.16)"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(200, 122, 43, 0)" },
          "50%": { boxShadow: "0 0 30px rgba(200, 122, 43, 0.28)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;