import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#0B0D10",
        graphite: "#171A1F",
        ivory: "#E8EAED",
        ember: "#A8AEB6",
        copper: "#CFD3D8",
        burgundy: "#5E6670",
        royal: "#41464D"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        ember: "0 0 90px rgba(168, 174, 182, 0.16)",
        copper: "0 24px 80px rgba(207, 211, 216, 0.16)"
      },
      backgroundImage: {
        "radial-burgundy": "radial-gradient(circle at top left, rgba(94, 102, 112, .28), transparent 35%)",
        "radial-copper": "radial-gradient(circle at bottom right, rgba(207, 211, 216, .2), transparent 32%)"
      }
    }
  },
  plugins: [animate]
};

export default config;
