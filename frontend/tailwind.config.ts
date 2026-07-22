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
        brand: {
          blue: "#1B2A4A",
          coral: "#FF6B35",
          orange: "#FF8C61",
          yellow: "#FFD166",
          offwhite: "#FAF7F2",
          mint: "#34D399",
          pink: "#F472B6",
          sky: "#60A5FA",
        },
        ws: {
          bg: "#F4F6F9",
          surface: "#FFFFFF",
          sidebar: "#FFFFFF",
          border: "rgba(0,0,0,0.06)",
          active: "rgba(255,107,53,0.08)",
          "active-text": "#FF6B35",
          muted: "#8B95A1",
          subtle: "#F8F9FB",
        },
        text: {
          primary: "#1B2A4A",
          secondary: "#4A5568",
          muted: "#718096",
        },
      },
      fontFamily: {
        heading: ["Outfit", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(27, 42, 74, 0.06)",
        card: "0 8px 40px rgba(27, 42, 74, 0.10)",
        "card-hover": "0 16px 60px rgba(27, 42, 74, 0.18)",
        coral: "0 8px 30px rgba(255, 107, 53, 0.30)",
      },
      backgroundImage: {
        "gradient-coral": "linear-gradient(135deg, #FF6B35 0%, #FF8C61 100%)",
        "gradient-hero": "linear-gradient(135deg, #FF6B35 0%, #FFD166 100%)",
        "gradient-blue": "linear-gradient(135deg, #1B2A4A 0%, #2D4A7A 100%)",
        "gradient-mint": "linear-gradient(135deg, #34D399 0%, #60A5FA 100%)",
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "float-medium": "floatMedium 4s ease-in-out infinite",
        "float-fast": "floatFast 3s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "draw-line": "drawLine 2s ease-in-out forwards",
        "blob-morph": "blobMorph 8s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(3deg)" },
        },
        floatMedium: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        floatFast: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(-2deg)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        drawLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        blobMorph: {
          "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "25%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
          "50%": { borderRadius: "50% 60% 30% 60% / 30% 40% 60% 70%" },
          "75%": { borderRadius: "40% 50% 60% 30% / 70% 30% 50% 60%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
