import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#08090D",
        card: "#101722",
        curtain: "#6A1034",
        accent1: "#FF4F87",
        accent2: "#00D9FF",
        highlight: "#F5C65B",
        "text-main": "#F8FAFC",
        muted: "#AAB2C5",
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "curtain-open-left": "curtainOpenLeft 2s cubic-bezier(0.77,0,0.18,1) forwards",
        "curtain-open-right": "curtainOpenRight 2s cubic-bezier(0.77,0,0.18,1) forwards",
        "fade-slide-up": "fadeSlideUp 0.9s ease forwards",
        "ring-breathe": "ringBreathe 7s ease-in-out infinite",
        "brand-glow": "brandGlow 4s ease-in-out infinite",
        "bulb-pulse": "bulbPulse 2.2s ease-in-out infinite",
        "swing-light": "swingLight 14s ease-in-out infinite",
        "frame-breathe": "frameBreathe 6s ease-in-out infinite",
        "clap-hands": "clapHands 0.9s ease-in-out infinite",
        "confetti-fall": "confettiFall linear forwards",
        "smoke-shift": "smokeShift 10s ease-in-out infinite alternate",
      },
      keyframes: {
        curtainOpenLeft: {
          to: { transform: "translateX(-102%)" },
        },
        curtainOpenRight: {
          to: { transform: "translateX(102%)" },
        },
        fadeSlideUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "none" },
        },
        ringBreathe: {
          "0%,100%": { opacity: "0.04", transform: "translate(-50%,-50%) scale(1)" },
          "50%": { opacity: "0.09", transform: "translate(-50%,-50%) scale(1.03)" },
        },
        brandGlow: {
          "0%,100%": { textShadow: "0 0 20px rgba(245,198,91,0.3)" },
          "50%": { textShadow: "0 0 40px rgba(245,198,91,0.6), 0 0 80px rgba(245,198,91,0.15)" },
        },
        bulbPulse: {
          "0%,100%": { opacity: "0.75", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.12)" },
        },
        swingLight: {
          "0%,100%": { transform: "rotate(-14deg)" },
          "50%": { transform: "rotate(14deg)" },
        },
        frameBreathe: {
          "0%,100%": { boxShadow: "0 0 80px rgba(106,16,52,0.2), 0 0 0 1px rgba(245,198,91,0.04)" },
          "50%": { boxShadow: "0 0 110px rgba(106,16,52,0.35), 0 0 30px rgba(245,198,91,0.08), 0 0 0 1px rgba(245,198,91,0.08)" },
        },
        clapHands: {
          "0%,100%": { transform: "rotate(-12deg) scale(1)" },
          "50%": { transform: "rotate(12deg) scale(1.1)" },
        },
        confettiFall: {
          "0%": { transform: "translateY(-20px) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(100vh) rotate(720deg)", opacity: "0" },
        },
        smokeShift: {
          from: { opacity: "0.5", transform: "scaleX(1) skewX(0deg)" },
          to: { opacity: "0.9", transform: "scaleX(1.06) skewX(0.5deg)" },
        },
      },
      boxShadow: {
        glow1: "0 0 30px rgba(255,79,135,0.35)",
        glow2: "0 0 30px rgba(0,217,255,0.35)",
        glow3: "0 0 30px rgba(245,198,91,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
