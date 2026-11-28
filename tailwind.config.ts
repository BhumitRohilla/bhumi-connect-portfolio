import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}", "!./src/components/ui/**"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        body: "var(--body)",
        muted: "var(--muted)",
        rule: "var(--rule)",
        highlight: "var(--highlight)",
        "amber-text": "var(--amber-text)",
        "dark-muted": "var(--dark-muted)",
        "dark-rule": "var(--dark-rule)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        hand: ["Caveat", "cursive"],
      },
      maxWidth: {
        page: "1240px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
