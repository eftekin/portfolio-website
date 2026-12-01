import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#fafafa",
          ink: "#171717",
          dim: "#737373",
          label: "#737373",
          muted: "#525252",
          season: "#8a8a8a",
          action: "#737373",
          accent: "#b91c1c",
          hairline: "rgb(23 23 23 / 0.14)",
          underline: "rgb(23 23 23 / 0.28)",
          placeholder: "#ededed",
        },
      },
      screens: {
        narrow: { raw: "(max-width: 820px)" },
        phone: { raw: "(max-width: 520px)" },
      },
      fontFamily: {
        display: ["var(--font-plex-sans)", "Helvetica Neue", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      transitionDuration: {
        240: "240ms",
      },
      transitionTimingFunction: {
        ease: "ease",
      },
    },
  },
  plugins: [],
} satisfies Config;
