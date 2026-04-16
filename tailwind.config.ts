import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      colors: {
        bg: "#000000",
        ink: "#ffffff",
        muted: "#cccccc",
        line: "#333333"
      },
      maxWidth: {
        layout: "1140px"
      },
      borderRadius: {
        lgx: "14px",
        mdx: "12px"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0, 0, 0, 0.04)"
      }
    }
  },
  plugins: []
};

export default config;
