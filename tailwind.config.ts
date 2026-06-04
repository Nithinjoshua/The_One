import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#0F0F12",
        graphite: "#1A1A1F",
        ivory: "#F5F1EA",
        ember: "#D97706",
        copper: "#C89B3C",
        burgundy: "#6D1F36",
        royal: "#4C1D95"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        ember: "0 0 90px rgba(217, 119, 6, 0.18)",
        copper: "0 24px 80px rgba(200, 155, 60, 0.18)"
      },
      backgroundImage: {
        "radial-burgundy": "radial-gradient(circle at top left, rgba(109, 31, 54, .35), transparent 35%)",
        "radial-copper": "radial-gradient(circle at bottom right, rgba(200, 155, 60, .22), transparent 32%)"
      }
    }
  },
  plugins: [animate]
};

export default config;
