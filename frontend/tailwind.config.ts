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
        poster: {
          cream: "#FFF1D6",
          peach: "#FFD6B8",
          coral: "#FF7B6B",
          pink: "#FF6FAE",
          yellow: "#FFD84D",
          teal: "#4FC3C8",
          ink: "#1E1E2A",
          purple: "#D8B4FE",
          mint: "#6EE7B7",
        },
        brand: {
          blue: "#1E1E2A",
          coral: "#FF7B6B",
          orange: "#FF7B6B",
          yellow: "#FFD84D",
          offwhite: "#FFF1D6",
          mint: "#4FC3C8",
          pink: "#FF6FAE",
          sky: "#4FC3C8",
        },
        ws: {
          bg: "#FFF1D6",
          surface: "#FFFFFF",
          sidebar: "#FFF9EF",
          border: "#1E1E2A",
          active: "#FFD6B8",
          "active-text": "#1E1E2A",
          muted: "#6B7280",
          subtle: "#FFF9EF",
        },
        text: {
          primary: "#1E1E2A",
          secondary: "#374151",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        heading: ["Plus Jakarta Sans", "Outfit", "sans-serif"],
        body: ["Inter", "sans-serif"],
        handwritten: ["Caveat", "cursive"],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.5rem",
      },
      boxShadow: {
        soft: "4px 4px 0px #1E1E2A",
        card: "5px 5px 0px #1E1E2A",
        "card-hover": "8px 8px 0px #1E1E2A",
        coral: "4px 4px 0px #1E1E2A",
        sticker: "3px 3px 0px #1E1E2A",
        "sticker-lg": "6px 6px 0px #1E1E2A",
        "sticker-xl": "8px 8px 0px #1E1E2A",
      },
      backgroundImage: {
        "gradient-coral": "linear-gradient(135deg, #FF7B6B 0%, #FFD84D 100%)",
        "gradient-hero": "linear-gradient(135deg, #FFF1D6 0%, #FFD6B8 100%)",
        "gradient-blue": "linear-gradient(135deg, #1E1E2A 0%, #2D2D3F 100%)",
        "gradient-mint": "linear-gradient(135deg, #4FC3C8 0%, #FF6FAE 100%)",
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "bounce-gentle": "bounceGentle 3s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(2deg)" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
