# Contributing to Project-Taja

Thank you for helping improve **Project-Taja**! Whether you are adding a new One UI primitive, building an experimental mini-app, or refining accessibility and documentation, this guide covers the workflow.

---

## Development Workflow

1. **Fork** the repository on GitHub and clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/Project-Taja.git
   cd Project-Taja
   npm install
   ```
2. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Develop & test locally** with hot module replacement:
   ```bash
   npm run dev
   ```
4. **Verify build & code quality** before committing (mandatory):
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
   All pull requests must pass `npm run build` with zero TypeScript or bundling errors.

---

## Conventional Commits

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for clear history and automated changelogs:

- `feat:` — a new component, mini-app, token, or user-facing capability
- `fix:` — a bug fix, layout fix, or accessibility correction
- `docs:` — documentation updates (`README.md`, comments, guides)
- `refactor:` — internal restructuring without behavior changes
- `style:` — token or visual polish without logic changes
- `chore:` — tooling, dependencies, or CI workflow updates

Examples:

```text
feat: add OneRadioGroup component with inset divider support
fix: prevent CollapsibleHeader title clipping on narrow viewports
docs: document accent token overrides in README
```

---

## Design Guidelines

- Use CSS custom properties from `src/tokens/tokens.css` rather than hardcoding hex colors.
- Ensure every new interactive primitive supports keyboard focus (`focus-visible`) and appropriate ARIA attributes.
- Verify both **Light Mode** (`#F6F6F8` / `#FFFFFF`) and **True AMOLED Dark Mode** (`#000000` / `#17171A`) before submitting your PR.
