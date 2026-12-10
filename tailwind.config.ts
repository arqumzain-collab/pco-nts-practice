import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0A1A3A",
        action: "#38BDF8",
        "action-hover": "#0284C7",
        "action-soft": "#F0F7FF",
        pass: "#16A34A",
        fail: "#DC2626",
      },
      backgroundImage: {
        "sky-gradient": "linear-gradient(90deg, #00BFFF 0%, #38BDF8 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
