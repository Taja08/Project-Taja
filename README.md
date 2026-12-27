# Project Taja

A modular UI/UX playground and reusable component library inspired by Samsung One UI. The home page is an interactive showcase for the component primitives, design tokens, light/dark themes, and accent colors.

## Getting started

```sh
npm install
npm run dev
```

Vite prints the local development URL. Run `npm run build` to type-check and create a production build, or `npm run preview` to preview that build locally. `npm run lint` runs Oxlint.

## Project structure

- `src/tokens/` — accent palette presets and typed design token values.
- `src/components/` — accessible One UI-inspired primitives: collapsible header, focus cards, grouped rows, buttons, switches, slider, floating navigation, and bottom dialog.
- `src/layouts/` — page shell and responsive split-pane layout.
- `src/pages/` — the live component showcase and `templates/` for future experiments.
- `src/styles.css` — CSS custom properties, theme surfaces, responsive rules, motion, and Tailwind CSS entry point.

The light theme uses a soft `#F6F6F8` canvas and white cards. The dark theme switches to a true black canvas and `#17171A` / `#1C1C1E` surfaces. Components consume the `--accent` custom property; the playground changes it live from the curated presets. Radius, spacing, elevation, blur, and typography values are also collected in `src/tokens/`.

## Add a UI/UX prototype

1. Create a page in `src/pages/` (or use `src/pages/templates/` for an experiment starter).
2. Compose it from primitives exported by `src/components/OneUI.tsx`, and wrap it in `OneUILayout` or `SplitPaneLayout` from `src/layouts/OneUILayout.tsx`.
3. Add or adjust shared values in `src/tokens/` and use CSS custom properties for theme-aware styling.
4. Render the page from `src/App.tsx`, or add a route when the project needs multiple navigable experiments.
