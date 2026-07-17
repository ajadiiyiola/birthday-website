import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FDF9F3",
        blush: "#F7D9E3",
        lavender: {
          50: "#FBF8FE",
          100: "#F3EBFA",
          200: "#E6D9F5",
          300: "#D3BCEC",
          400: "#B784E0",
          500: "#9A5FCB",
          600: "#7C46AC",
          700: "#6B3FA0",
          800: "#4E2C77",
          900: "#3D2B56",
        },
        gold: {
          200: "#EAD9B6",
          300: "#DFC28E",
          400: "#D4AF7A",
          500: "#C29A5C",
        },
        ink: "#3D2B56",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        hand: ["var(--font-caveat)", "cursive"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      backgroundImage: {
        "paper-texture":
          "radial-gradient(circle at 20% 20%, rgba(183,132,224,0.08) 0%, transparent 45%), radial-gradient(circle at 80% 60%, rgba(247,217,227,0.25) 0%, transparent 50%)",
      },
      boxShadow: {
        polaroid: "0 10px 30px -8px rgba(61,43,86,0.35)",
        glass: "0 8px 32px 0 rgba(107,63,160,0.15)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        floatSlow: {
          "0%,100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-12px) translateX(8px)" },
        },
        twinkle: {
          "0%,100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        glowPulse: {
          "0%,100%": { boxShadow: "0 0 20px rgba(183,132,224,0.5)" },
          "50%": { boxShadow: "0 0 45px rgba(183,132,224,0.9)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        floatSlow: "floatSlow 8s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        glowPulse: "glowPulse 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
