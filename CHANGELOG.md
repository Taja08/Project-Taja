# Changelog

All notable changes to **Project-Taja** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-27

### Added

- Initialized **Project-Taja** with Vite, React, TypeScript, Tailwind CSS, and `lucide-react`.
- Added dynamic `vite.config.ts` base-path switching for local development (`/`) and GitHub Pages (`/Project-Taja/`).
- Created the One UI token architecture (`src/tokens/`) featuring Light Mode (`#F6F6F8` / `#FFFFFF`), True AMOLED Dark Mode (`#000000` / `#17171A`), spring motion curve (`cubic-bezier(0.22, 1, 0.36, 1)`), frosted-glass blur tokens, and a persistent live Accent Switcher (`One UI Blue`, `Mint`, `Lavender`, `Coral`).
- Built reusable Samsung One UI components (`src/components/`):
  `CollapsibleHeader`, `FocusCard`, `GroupedListRow`, `OneButton`, `OneSwitch`, `OneSlider`, `FloatingNavBar`, and `BottomSheetDialog`.
- Built the responsive `OneUIShell` layout (`src/layouts/`) with mobile-first ergonomics and tablet/desktop split-pane layout.
- Shipped **One Focus** (`src/apps/one-focus/`): circular SVG progress timer, preset modes (`25 min Focus`, `5 min Break`, `45 min Deep Work`), `OneSlider` custom duration, persistent `localStorage` Focus Tasks, and a live `AppearanceSheet`.
- Shipped the interactive **Components Playground** (`src/pages/ComponentsPlayground.tsx`) with live controls, dialogs, color swatches, and typography scale inspection.
- Added open-source documentation (`README.md`, `CONTRIBUTING.md`, `LICENSE`), issue/PR templates, and GitHub Pages CI/CD workflow (`.github/workflows/deploy.yml`).
