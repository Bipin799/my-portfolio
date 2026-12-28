# Portfolio Project - AI Agent Guidelines & Architecture

This document serves as the master context and rulebook for any AI agent working on this repository. It defines the project's overview, architecture, folder structure, design system, and coding standards.

## 1. Project Overview & Tech Stack

**Bipin Prajapati — Portfolio & Workspace** is a frontend-only React application combining a public developer portfolio landing page with an authenticated workspace dashboard (orders, users, analytics preview, profile, and settings).

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite (`npm start` or `npm run build`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Base UI Primitives (`@base-ui/react`) + shadcn/ui
- **Class Merging Engine:** `cn` imported directly from `'cn'` (replaces `clsx` & `tailwind-merge`)
- **Animations:** Framer Motion
- **Icons:** Lucide React (`lucide-react`) + custom SVGs (`src/components/icons/`)
- **State:** Redux Toolkit (Data state) + React Context (Theme state)
- **Routing:** React Router DOM v7
- **HTTP & Forms:** Axios (`src/services/api/`), EmailJS (`@emailjs/browser`)
- **Tooling:** ESLint, Prettier, Husky, `lint-staged`

## 2. Directory Structure & Architecture

When adding or modifying code, adhere strictly to this folder structure:

- `/src/assets/`: Static files (images, icons, resumes).
- `/src/lib/`: Core helpers (`axios`, `storage`, `logger`).
- `/src/components/ui/`: **shadcn/ui reusable primitives** (`button.tsx`, `card.tsx`, `badge.tsx`, `input.tsx`, etc.) using `@base-ui/react` and `cn` directly from `'cn'`.
- `/src/components/`: Shared, generic UI components (`Navbar`, `Footer`, `ThemeToggle`, `ThemeCustomizer`, `MainCard`, `layout`, `icons`, `common`, `PrivacyPolicy`, `TermsOfService`). Keep these free of business logic.
- `/src/sections/`: Feature- and page-specific blocks (`landing/`, `home/`, `dashboard/`, `order/`).
- `/src/views/`: Page-level compositions:
  - `landing/`: Public portfolio page (`Home`, `About`, `Skills`, `Gallery`, `Contact`).
  - `home/`: Home view composition.
  - `auth/`: `login`, `register`.
  - `dashboard/`: `dashboard`, `analytics` (UI preview), `users` (list, details, form), `profile`, `settings`, `components`.
- `/src/routes/`: Route definitions (`app-routes.tsx`, `protected-route.tsx`, `public-route.tsx`).
- `/src/services/api/`: API clients (`api-client.ts`, `auth-api.ts`, `dashboard-api.ts`, `order-api.ts`, `user-api.ts`).
- `/src/store/`: Redux store, middleware, selectors, and slices (`auth`, `dashboard`, `order`, `user`).
- `/src/contexts/`: React Context providers (`theme-context.tsx`).
- `/src/hooks/`: Custom reusable React hooks.
- `/src/index.css`: Tailwind v4 `@theme` config, light/dark/`[data-color-preset]` CSS custom properties, and glassmorphism/gradient utility classes.
- `/skills/`: AI agent skill guides (`code-review/SKILL.md`, `portfolio-architecture/SKILL.md`).

## 3. Design System & Aesthetics

1. **Glassmorphism:** Use the reusable Tailwind utility classes `.glass-card`, `.glass-card-hover`, and `.glass-nav` from `src/index.css` (`backdrop-filter: blur`, semi-transparent background, subtle borders).
2. **Color Palette & Theming:** Primary brand colors are Indigo, Blue, and Teal. Use semantic CSS-variable tokens (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`, `bg-primary`, `bg-secondary`, `bg-accent`, `bg-destructive`) so light mode, `.dark` mode, and `[data-color-preset]` themes work consistently. Use gradients (`gradient-brand`, `bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-400`) for text accents and hero CTA buttons.
3. **Animations:** Interactive elements and section reveals use `framer-motion` (`initial="hidden" whileInView="visible"`).
4. **Typography:** `Outfit` for headings (`font-heading`) and `Inter` for body text (`font-sans`).

## 4. Environment, Backend Contract & Security

- This repository is **frontend-only** (no backend, database, or server-side auth).
- Configure `VITE_API_BASE_URL` in `.env` (defaults to `/api` for same-origin or dev proxy).
- Expected API endpoints relative to `VITE_API_BASE_URL`:
  - `POST /auth/login`, `POST /auth/register`, `GET /auth/me`, `POST /auth/logout`
  - `GET /orders`, `GET /users`
- **Auth security:** Requests use credentialed `HttpOnly` session cookies. Do **not** store access tokens or passwords in `localStorage`.
- **Dashboard data note:** The analytics screen (`src/views/dashboard/analytics/`) is a UI preview with illustrative chart values until a real analytics endpoint exists.

## 5. Development Commands & Quality Checks

```bash
npm start          # Start Vite dev server
npm run build      # Type-check (tsc) and build for production
npm run preview    # Preview the production build locally
npm run lint       # Run ESLint across src/
npm run lint:fix   # Auto-fix ESLint issues
npm run prettier   # Format src/ with Prettier
```

GitHub Actions runs linting and the production build on pushes and pull requests targeting `dev` and `master`.

## 6. Coding Standards

- Write strictly typed TypeScript — avoid `any` and handle optional/`null`/`undefined` values safely.
- Keep components DRY; extract reusable logic into `src/hooks/`, `src/utils/`, or `src/lib/`.
- Do not leave stray `console.log` statements in production code.
- Always follow [skills/code-review/SKILL.md](skills/code-review/SKILL.md) and [skills/portfolio-architecture/SKILL.md](skills/portfolio-architecture/SKILL.md) for reviews and new features.
