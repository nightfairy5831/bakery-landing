import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        bakery: {
          brown: "#6B3A2A",
          "brown-dark": "#4A2518",
          cream: "#FFF8F0",
          gold: "#D4A053",
          "gold-light": "#E8C488",
          "gold-dark": "#B8863A",
          charcoal: "#2D2D2D",
        },
      },
      backgroundImage: {
        "gradient-bakery":
          "linear-gradient(135deg, #6B3A2A 0%, #D4A053 100%)",
        "gradient-gold":
          "linear-gradient(135deg, #D4A053 0%, #E8C488 100%)",
        "gradient-warm":
          "linear-gradient(135deg, #4A2518 0%, #6B3A2A 50%, #D4A053 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
