# RMG Frontend Architecture

This project uses a **feature-based React architecture** on top of Vite.

## Goals

- Keep UI and business concerns organized as features grow.
- Make ownership clear by grouping related files.
- Encourage reuse of UI primitives and shared utilities.

## Directory layout

```text
src/
  app/                 # App composition/root modules
  components/
    ui/                # Reusable presentational components
  features/
    home/              # Feature module (screen + feature-specific logic)
  layouts/             # Shared page layouts/wrappers
  lib/                 # Shared config/utilities/services
  styles/              # Global styling and design tokens
```

## Architectural conventions

1. **App shell and composition**
   - `src/app/App.jsx` composes layouts and features.
2. **Feature-first pages**
   - Route/page content starts inside `src/features/<feature-name>/`.
3. **Reusable UI primitives**
   - Generic, shareable components live in `src/components/ui/`.
4. **Global styles only once**
   - `src/styles/index.css` is imported at the app entrypoint.
5. **Shared cross-cutting logic**
   - Config and helpers live in `src/lib/`.

## Next suggested additions

- Add routing (`react-router-dom`) with one folder per route feature.
- Add testing (`vitest`, `@testing-library/react`) with `*.test.jsx` near components.
- Add typed contracts (TypeScript or JSDoc) for feature interfaces.
