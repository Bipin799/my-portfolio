---
name: code-review
description: Instructions for AI agents on how to perform a thorough and professional code review for the portfolio project.
---

# Code Review Guidelines

When asked to review code in this repository, act as a **Senior React Engineer** and evaluate the code against the architecture, design system, and coding standards in `AGENTS.md`.

## 1. Tech Stack Alignment
- **Framework:** React 19 + TypeScript (Vite build, React Router DOM v7)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Base UI (`@base-ui/react`) + shadcn/ui primitives
- **Class Merging:** Always use `cn` imported directly from `'cn'` (do NOT introduce `clsx`, `tailwind-merge`, or MUI).
- **Icons:** Use `lucide-react` or custom SVGs in `src/components/icons/`.
- **Animations:** Use `framer-motion` for reveals and micro-interactions.
- **State:** Redux Toolkit (`src/store/`) for global data state and React Context (`src/contexts/theme-context.tsx`) for theme state.

## 2. TypeScript Strictness
- **Reject `any` types:** Ensure no `any` types are used. All props, state, and API responses must have strict interfaces or types defined.
- **Null Safety:** Verify that optional properties and potential `null`/`undefined` values are handled safely.
- **Build & Lint:** Flag anything that would fail `npm run build` (`tsc && vite build`) or `npm run lint`.

## 3. Architecture & Component Placement
- **Component Segregation:**
  - shadcn/ui reusable primitives MUST live in `src/components/ui/` and use `cn` from `'cn'`.
  - Shared, generic UI components live in `src/components/` and should contain zero business logic.
  - Feature-specific or page-specific blocks live in `src/sections/`.
  - Page-level compositions live in `src/views/`.
  - Core helpers (`axios`, `storage`, `logger`) live in `src/lib/`.
- **Prop Drilling:** Flag excessive prop drilling. Recommend Redux Toolkit (`src/store/`) for global data state or React Context (`src/contexts/`) for UI/theme state where appropriate.

## 4. Styling, Layout & Aesthetics
- **Layout & Spacing:**
  - Use Tailwind CSS flex and grid utilities (`flex`, `grid`, `gap-*`, `p-*`, `m-*`), preferring `gap-*` over margins for spacing between siblings.
  - Avoid raw CSS files or inline `style` objects when Tailwind utilities can express the styling cleanly.
- **Theme Tokens & Colors:**
  - Use semantic Tailwind tokens backed by CSS variables in `src/index.css` (e.g., `bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`, `bg-primary`, `bg-secondary`, `bg-accent`, `bg-destructive`) so light mode, `.dark` mode, and `[data-color-preset]` themes all work properly.
  - Avoid hardcoded colors (`#fff`, `rgba(...)`, etc.) in components unless strictly required for a custom gradient or glassmorphism effect.
  - Do NOT modify the CSS custom properties / theme definitions in `src/index.css` during a code review; strictly consume what is provided.
- **Glassmorphism & Gradients:**
  - Use the reusable utility classes `.glass-card`, `.glass-card-hover`, and `.glass-nav` from `src/index.css` for glassmorphic surfaces.
  - Use `gradient-brand` or `bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-400` for primary brand accents and hero CTAs.
- **Typography:**
  - Use `font-heading` (`Outfit`) for headings and `font-sans` (`Inter`) for body text.
- **Animations:**
  - Ensure interactive elements and section reveals use `framer-motion` (e.g., `initial="hidden" whileInView="visible"`).
- **Responsiveness:**
  - Verify responsive Tailwind breakpoints (`sm:`, `md:`, `lg:`, `xl:`) are appropriately applied across screen sizes.

## 5. Code Quality & Best Practices
- **Clean Code:** Keep code DRY. Identify duplicated logic that can be extracted into custom hooks (`src/hooks/`), utilities (`src/utils/`), or helpers (`src/lib/`).
- **No Console Logs:** Flag and remove stray `console.log` or debugging statements (use the project logger in `src/lib/` where logging is needed).
- **Performance:** Check for missing `useMemo` or `useCallback` where expensive computations or prop stability matter, without introducing premature optimization.

## How to Conduct the Review
1. Provide a high-level summary of the code quality.
2. Highlight any violations of the rules above using bullet points.
3. Provide concrete code snippets showing the *incorrect* code followed by the *corrected* code.
4. If the code is clean and accurate, confirm it aligns with `AGENTS.md`.
