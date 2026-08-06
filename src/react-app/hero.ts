// hero.ts
//
// Bug fix: Tailwind v4's CSS pipeline (`@plugin './hero.ts'` in index.css)
// loads its HeroUI theme from THIS file's `heroui(...)` call — not from
// tailwind.config.ts, which nothing here ever references (no `@config`
// directive). The brand palette used to live there and was silently
// ignored, rendering as HeroUI's default blue/violet. tailwind.config.ts
// has been removed; this is the one place theme customization actually
// takes effect.
import { heroui } from "@heroui/react";

export default heroui({
  addCommonColors: false,
  defaultTheme: "light",
  defaultExtendTheme: "dark",
  themes: {
    light: {
      colors: {
        primary: {
          50: "#FBF3EC",
          100: "#F3E0CE",
          200: "#E3BE97",
          300: "#CE9962",
          400: "#B87940",
          500: "#804B23",
          600: "#6B3D1C",
          700: "#543017",
          800: "#3D2310",
          900: "#24140A",
        },
        secondary: {
          50: "#F4F6F2",
          100: "#E5EADF",
          200: "#CBD5BF",
          300: "#AFC09E",
          400: "#99AF88",
          500: "#7D9A6C",
          600: "#647E55",
          700: "#4C6041",
          800: "#35442D",
          900: "#20291B",
        },
        background: "#FFFFFF",
        foreground: "#211A14",
      },
      layout: {
        radius: {
          small: "0.25rem",
          medium: "0.5rem",
          large: "0.75rem",
        },
        borderWidth: {
          small: "1px",
          medium: "2px",
          large: "3px",
        },
      },
    },
    dark: {
      colors: {
        primary: {
          50: "#F3E4D3",
          100: "#E8CCAA",
          200: "#D9AC79",
          300: "#C68B4E",
          400: "#A96B34",
          500: "#B87940",
          600: "#8F5A2E",
          700: "#6B3D1C",
          800: "#472811",
          900: "#241606",
        },
        secondary: {
          50: "#EAEFE5",
          100: "#D3DDC7",
          200: "#B4C4A0",
          300: "#99AF88",
          400: "#7D9A6C",
          500: "#8FA97B",
          600: "#647E55",
          700: "#4C6041",
          800: "#2C3A24",
          900: "#161F12",
        },
        background: "#16130F",
        foreground: "#EFEAE3",
      },
      layout: {
        radius: {
          small: "0.25rem",
          medium: "0.5rem",
          large: "0.75rem",
        },
        borderWidth: {
          small: "1px",
          medium: "2px",
          large: "3px",
        },
      },
    },
  },
});
