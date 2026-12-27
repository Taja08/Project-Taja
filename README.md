# Project-Taja

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![GitHub Pages](https://img.shields.io/badge/Demo-GitHub%20Pages-0381FE)](https://taja08.github.io/Project-Taja/)

**A modular Samsung One UI-inspired design system, interactive component playground, and functional focus mini-app built with React, TypeScript, and Tailwind CSS.**

---

## Live Demo

Explore **One Focus** and the interactive **Components Playground** live on GitHub Pages:

**[https://taja08.github.io/Project-Taja/](https://taja08.github.io/Project-Taja/)**

## Preview

> **Preview Screenshot Placeholder**
>
> Replace this block with captured light/dark screenshots once deployed:
> ```md
> ![Project-Taja Preview](./docs/preview.png)
> ```

---

## One UI Design Principles

Project-Taja translates Samsung One UI's ergonomic and visual grammar directly to the modern web:

1. **Viewing Area vs. Interaction Area**
   `CollapsibleHeader` reserves the upper ~32–35% of the viewport at scroll top for a spacious, centered title and status subtitle, then smoothly collapses into a sticky frosted-glass top bar on scroll so interactive controls remain within effortless reach.
2. **Focus Cards & Soft Geometry**
   Related controls live inside high-radius `FocusCard` containers (`26px` border radius) separated by subtle inset dividers (`GroupedListRow`) instead of harsh full-bleed borders.
3. **Light & True AMOLED Dark Surfaces**
   - **Light Mode:** Soft off-white canvas (`#F6F6F8`) with crisp white Focus Cards (`#FFFFFF`).
   - **True AMOLED Dark Mode:** Pure black canvas (`#000000`) with elevated dark Focus Cards (`#17171A`).
   - **Live Accent Switcher:** One UI Blue (`#0381FE`, default), Mint (`#0BB884`), Lavender (`#8A63F6`), and Coral (`#FF5D52`), persisted automatically in `localStorage`.
4. **Modern Surfaces & Spring Motion**
   Frosted-glass floating navigation and sheets (`backdrop-filter: blur(...)`) paired with smooth spring-like curves (`cubic-bezier(0.22, 1, 0.36, 1)`) and subtle press-scale feedback.
5. **Adaptive Responsive Split-Pane**
   Mobile-first single-column layout that transitions cleanly into a sticky two-pane One UI shell on tablet and desktop screens.

---

## Included Experiences

- **Tab 1 — One Focus (`src/apps/one-focus/`)**
  - Circular SVG progress timer with Start/Pause/Reset, presets (`25 min Focus`, `5 min Break`, `45 min Deep Work`), and custom `OneSlider` duration control (`1`–`90` min).
  - Persistent Focus Tasks (`add`, `complete`, `delete`, `clear completed`) saved in `localStorage`.
  - Quick Appearance Sheet (`BottomSheetDialog`) for live Light/AMOLED Dark and Accent switching.
- **Tab 2 — Components Playground (`src/pages/ComponentsPlayground.tsx`)**
  - Live interactive testbed for `CollapsibleHeader`, `FocusCard`, `GroupedListRow`, `OneButton` (`primary`, `tonal`, `ghost`), `OneSwitch`, `OneSlider`, `FloatingNavBar`, `BottomSheetDialog`, color tokens, and typography scale.

---

## Quickstart

```bash
# 1. Clone the repository
git clone https://github.com/Taja08/Project-Taja.git
cd Project-Taja

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev

# 4. Run typecheck, lint, and production build
npm run typecheck
npm run lint
npm run build
```

---

## Project Structure

```text
Project-Taja/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── workflows/
│   │   └── deploy.yml              # CI build check & GitHub Pages deployment
│   └── pull_request_template.md
├── src/
│   ├── apps/
│   │   └── one-focus/              # First complete One UI mini-app
│   ├── components/                 # Reusable One UI primitives
│   │   ├── BottomSheetDialog.tsx
│   │   ├── CollapsibleHeader.tsx
│   │   ├── FloatingNavBar.tsx
│   │   ├── FocusCard.tsx
│   │   ├── GroupedListRow.tsx
│   │   ├── OneButton.tsx
│   │   ├── OneSlider.tsx
│   │   └── OneSwitch.tsx
│   ├── layouts/                    # Responsive One UI shell & split-pane
│   ├── pages/                      # Interactive component & token playground
│   └── tokens/                     # CSS custom properties, theme context & TS tokens
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── vite.config.ts                  # Dynamic base path for local dev & GitHub Pages
```

### Adding a New Mini-App

1. Create a folder under `src/apps/<your-app>/`.
2. Wrap your screen with `OneUIShell` from `src/layouts/` and compose UI blocks with `FocusCard`, `GroupedListRow`, and `OneButton`.
3. Register a new tab entry in `src/App.tsx` inside `NAV_ITEMS` so it appears in `FloatingNavBar`.

---

## Contributing

Contributions are warmly welcomed! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for release notes.

## License

Released under the [MIT License](./LICENSE) © 2026 Tajammel Hussain.
