---
name: portfolio-architecture
description: Comprehensive architecture, styling, and coding guidelines for developing the React portfolio project.
---

# Portfolio Project - AI Agent Guidelines & Architecture

This skill provides essential context and instructions for AI agents working on this repository. It defines the project's architecture, folder structure, design system, and professional coding standards aligned with `AGENTS.md`.

## 1. Project Overview & Tech Stack
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite (Start server with `npm start`, build with `npm run build`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Base UI Primitives (`@base-ui/react`) + shadcn/ui
- **Class Merging Engine:** `cn` imported directly from `'cn'` (replaces `clsx` & `tailwind-merge`)
- **Icons:** Lucide React (`lucide-react`) + custom SVGs (`src/components/icons/`)
- **Animations:** Framer Motion
- **State:** Redux Toolkit (Data state) + React Context (Theme state)
- **Routing:** React Router DOM v7

## 2. Directory Structure & Architecture
When adding or modifying code, adhere strictly to this folder structure:
- `/src/assets/`: Static files (images, icons, resumes).
- `/src/lib/`: Core helpers (`axios`, `storage`, `logger`).
- `/src/components/ui/`: **shadcn/ui reusable primitives** (`button.tsx`, `card.tsx`, `badge.tsx`, `input.tsx`, etc.) using `cn` directly from `'cn'`.
- `/src/components/`: **Reusable, generic UI components** (e.g., `Navbar`, `Footer`, `ThemeToggle`, `ThemeCustomizer`). These should NOT contain business logic.
- `/src/sections/`: **Feature-specific or page-specific blocks** (e.g., Hero, About, Gallery, Contact). This is where complex page layouts live.
- `/src/views/`: **Page-level components** that compose multiple sections (e.g., `landing/index.tsx`).
- `/src/store/`: Redux slices and store configuration.
- `/src/contexts/`: React Context providers (`theme-context.tsx`).
- `/src/hooks/`: Custom reusable React hooks.
- `/src/services/`: API wrappers (e.g., axios instances, API modules).
- `/src/index.css`: Tailwind v4 `@theme` configuration, CSS custom properties (light, `.dark`, and `[data-color-preset]` themes), and reusable glassmorphism/gradient utility classes.

## 3. Creating & Managing Reusable Components
- **Location:**
  - Low-level UI primitives go in `src/components/ui/{component}.tsx` using `@base-ui/react` and `cn` from `'cn'`.
  - Composite reusable components go in `src/components/{ComponentName}/{ComponentName}.tsx`.
- **Props:** Always define a strict TypeScript `interface` for props. Do not use `any`.
- **Styling:** Use Tailwind CSS utility classes and semantic tokens from `src/index.css`. Avoid creating separate CSS files unless absolutely necessary.
- **Responsiveness:** Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`) to ensure components adapt cleanly across screen sizes.
- **Exporting:** Use named exports in an `index.ts` file if a component folder becomes complex.

## 4. Design System & Aesthetics (The "Wow Factor")
This project prioritizes a highly modern, visually striking aesthetic. Future AI agents MUST adhere to these design rules:
1. **Glassmorphism:** Use the reusable `.glass-card`, `.glass-card-hover`, and `.glass-nav` utility classes from `src/index.css` (`backdrop-filter: blur`, semi-transparent backgrounds, subtle borders that adapt to light/dark mode).
2. **Color Palette:** Primary brand colors are Indigo, Blue, and Teal. Use semantic CSS-variable tokens (`bg-primary`, `bg-secondary`, `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, etc.) and gradients (`gradient-brand` or `bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-400`) for emphasis text, active states, and hero CTA buttons.
3. **Animations:** Interactive elements and section reveals should use `framer-motion`.
   - **Scroll Reveal:** Use `initial="hidden" whileInView="visible" viewport={{ once: true }}` with stagger variants (`containerVariants`, `itemVariants`) for sections.
   - **Micro-interactions:** Add subtle hover effects (e.g., `whileHover={{ scale: 1.05 }}`) and hover borders/glows to interactive cards and icons.
4. **Typography:** Use `Outfit` (`font-heading`) for headings (`h1`-`h6`) and `Inter` (`font-sans`) for body text.

## 5. Professional Coding Standards (AI Prompts)
AI Agents, when generating code for this repo, MUST follow this prompt/persona:
> "Act as a Senior React Engineer and UX Expert. Write clean, DRY, and strictly typed TypeScript code using React 19, Tailwind CSS v4, `@base-ui/react`, and `cn` from `'cn'`. Prioritize stunning visual aesthetics without compromising accessibility, dark/preset theme compatibility, or performance. Never leave `console.log` statements in production code. Fail fast if TypeScript definitions are missing, and always fix TS and lint errors proactively."

## 6. Standard Workflows
- **Adding a new section to the Landing Page:**
  1. Create the section component in `src/sections/landing/{SectionName}/`.
  2. Build layout with Tailwind flex/grid (`gap-*` first) and semantic tokens / `.glass-card` utilities.
  3. Implement `framer-motion` variants for scroll animations (`initial="hidden" whileInView="visible"`).
  4. Export it and add it to `src/views/landing/index.tsx`.
- **Modifying the Theme:**
  1. Edit the CSS custom properties (`:root`, `.dark`, and `[data-color-preset='...']`) and `@theme` tokens in `src/index.css`.
  2. Keep theme switching logic inside `src/contexts/theme-context.tsx`.
- **Updating Shared UI Primitives:**
  1. Add or update primitives in `src/components/ui/` using `@base-ui/react` and `cn` from `'cn'`.
