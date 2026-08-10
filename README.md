# Raghunandhan T — Portfolio

A personal portfolio site for **Raghunandhan T**, a Computer Science Engineering student. The site presents his work as a bold bento-grid editorial design — deep black, warm cream, and electric orange — covering his projects, technical stack, experience, and recognition.

Built with [React 19](https://react.dev) + [Vite](https://vite.dev).

## Features

- **Bento-grid editorial layout** — hero, about, education, projects, skills, experience, recognition, and contact sections
- **Fully responsive** — desktop, tablet, and mobile layouts with a hamburger/drawer navigation on small screens
- **Performance-aware** — hero photo served as AVIF/WebP with a PNG fallback via `<picture>`, self-hosted variable fonts (Geist / Geist Mono / Inter via `@fontsource-variable`) bundled and hashed by Vite with zero external font requests, and layout-shift-free image rendering
- **Accessible** — `prefers-reduced-motion` support, `aria-hidden` on decorative elements, semantic sections, and keyboard-friendly mobile menu
- **SEO / sharing** — Open Graph + Twitter Card meta tags, JSON-LD `Person` structured data, theme-color, and a custom favicon set

## Stack

| Layer       | Tech                                        |
| ----------- | ------------------------------------------- |
| UI          | React 19 (functional components + hooks)    |
| Build       | Vite 7                                      |
| Language    | JavaScript (JSX)                            |
| Styling     | Plain CSS with custom properties (tokens)   |
| Linting     | ESLint 9 (flat config) + eslint-plugin-react-hooks |

## Getting started

Prerequisites: [Node.js](https://nodejs.org) 18+ (20+ recommended) and npm.

```bash
# Install dependencies
npm install

# Start the dev server (HMR)
npm run dev

# Lint
npm run lint

# Production build (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview

# Typography & layout audit (spins up its own dev server + headless Chrome)
npm run audit
```

## Typography & layout audit

`npm run audit` runs a zero-dependency [Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/) script that verifies the site at eight breakpoints (320 → 1920px):

- **Horizontal overflow** — no page may scroll sideways
- **Hero title** — never clipped, never touches the screen edges; reports the active font-size / letter-spacing / line-height
- **Hero lines** — each of the three lines fully inside the viewport
- **Section headlines** — never overflow their container
- **Fonts** — confirms the self-hosted Geist / Geist Mono / Inter variable fonts actually loaded

It exits `0` only when every check passes at every breakpoint.

```bash
# Audit an already-running dev server instead of starting one
npm run audit -- --url http://localhost:5173

# Custom breakpoints / JSON output (for CI or scripting)
npm run audit -- --widths "375,768,1440" --height 900
npm run audit -- --url http://localhost:5173 --json
```

## Project structure

```
├── index.html          # Entry HTML + meta/OG/JSON-LD tags (fonts are bundled)
├── scripts/
│   └── audit.mjs       # Breakpoint typography/layout audit (npm run audit)
├── public/             # Static assets (favicons, hero photo)
├── src/
│   ├── main.jsx        # React root
│   ├── index.css       # Global baseline, tokens, shared layout styles
│   ├── App.jsx         # App shell composing all sections
│   └── components/     # Section components (Navbar, Hero, … Footer)
```

## Deployment

This is a static site — build with `npm run build` and serve the `dist/` directory from any static host (Netlify, Vercel, GitHub Pages, etc.). No server or environment variables are required.

## License

MIT © Raghunandhan T
