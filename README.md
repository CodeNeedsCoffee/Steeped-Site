# 🫖 Steeped Site Codebase

The project site for **[Steeped: Modern Audiobooks](https://github.com/CodeNeedsCoffee/Steeped)** — an
independent, unofficial Flutter client for a self-hosted [Audiobookshelf](https://www.audiobookshelf.org/)
server. Built with **React**, **Vite**, **HeroUI**, and **TailwindCSS**, same as
[codeneedscoffee.com](https://codeneedscoffee.com).

**Steeped is an independent, unofficial project.** Neither it nor this site is affiliated with, endorsed
by, or maintained by the Audiobookshelf team.

---

## 🚀 Features

* **HeroUI + Tailwind** styling, themed around the Steeped logo's own brown/sage palette
* **Dark/Light mode** toggle synced to your system preferences
* **Optimized with Vite** for lightning-fast builds
* **Deployed via Cloudflare Workers** for speed and reliability

---

## 🛠️ Tech Stack

* **Framework:** React + TypeScript
* **UI Components:** [HeroUI](https://www.heroui.com)
* **Styling:** [Tailwind CSS](https://tailwindcss.com)
* **Build Tool:** [Vite](https://vite.dev)
* **Deployment:** [Cloudflare Workers](https://github.com/cloudflare/templates/tree/v5.6.1/vite-react-template)

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/CodeNeedsCoffee/Steeped-Site.git
```

Navigate to the project directory:

```bash
cd Steeped-Site
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

## 💾 Production

Build your project for production:

```bash
npm run build
```

Preview your build locally:

```bash
npm run preview
```

Deploy your project to Cloudflare Workers:

```bash
npm run build && npm run deploy
```

Monitor your workers:

```bash
npx wrangler tail
```

## 🌗 Theme

Light/dark mode is driven by `src/hooks/useTheme.ts`, which syncs to your system preference on load and
toggles the `dark` class on `<html>` from there (matched by `@custom-variant dark` in `index.css`). HeroUI's
color tokens pick up the rest via the custom `primary`/`secondary` palettes passed to `heroui(...)` in
`src/react-app/hero.ts` — that's the file Tailwind v4's pipeline actually loads (`@plugin './hero.ts'` in
`index.css`), so theme customization belongs there, not in a `tailwind.config.ts` nothing references.

---

## 📂 Project Structure

```
src/
├── react-app/
│   ├── App.tsx              # Main React component
│   ├── hero.ts              # HeroUI Tailwind plugin registration
│   ├── index.css            # Tailwind + HeroUI entry styles
│   └── main.tsx              # Entry point
├── hooks/useTheme.ts        # Theme management hook
└── worker/index.ts          # Cloudflare Worker (Hono) backend
```

---

## 📜 License

This project is licensed under the [MIT License](./LICENSE).
