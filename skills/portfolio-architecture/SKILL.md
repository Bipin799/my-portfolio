---
name: portfolio-architecture
description: Comprehensive architecture, styling, and coding guidelines for developing the React portfolio project.
---

# Portfolio Project - AI Agent Guidelines & Architecture

This skill provides essential context and instructions for AI agents working on this repository. It defines the project's architecture, folder structure, design system, and professional coding standards.

## 1. Project Overview & Tech Stack
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite (Start server with `npm start`, build with `npm run build`)
- **Styling:** Material UI (MUI v5) + Emotion
- **Animations:** Framer Motion
- **State:** Redux Toolkit (Data state) + React Context (Theme state)
- **Routing:** React Router DOM v6

## 2. Directory Structure & Architecture
When adding or modifying code, adhere strictly to this folder structure:
- `/src/assets/`: Static files (images, icons, resumes).
- `/src/components/`: **Reusable, generic UI components** (e.g., custom buttons, theme customizer, customized text fields). These should NOT contain business logic.
- `/src/sections/`: **Feature-specific or page-specific blocks** (e.g., Hero, About, Gallery, Contact). This is where complex page layouts live.
- `/src/views/`: **Page-level components** that compose multiple sections (e.g., `landing/index.tsx`).
- `/src/theme/`: **The Design System**. Contains palette definitions (`colors.ts`), typography rules, and global component overrides.
- `/src/store/`: Redux slices and store configuration.
- `/src/contexts/`: React Context providers (e.g., `theme-context.tsx`).
- `/src/hooks/`: Custom reusable React hooks.
- `/src/services/`: API wrappers (e.g., axios instances, `auth-api.ts`).

## 3. Creating & Managing Reusable Components
- **Location:** Place in `src/components/{ComponentName}/{ComponentName}.tsx`.
- **Props:** Always define a strict TypeScript `interface` for props. Do not use `any`.
- **Styling:** Use MUI's `sx` prop for local styling. Avoid creating separate CSS files unless absolutely necessary.
- **Responsiveness:** Always use MUI breakpoints (`{ xs, sm, md, lg, xl }`) in the `sx` prop to ensure components are fully responsive across devices.
- **Exporting:** Use named exports in an `index.ts` file if the component folder becomes complex.

## 4. Design System & Aesthetics (The "Wow Factor")
This project prioritizes a highly modern, visually striking aesthetic. Future AI agents MUST adhere to these design rules:
1. **Glassmorphism:** Use the reusable `getGlassStyles(theme)` pattern (or equivalent logic) for cards and containers. This involves semi-transparent backgrounds, `backdropFilter: blur`, and subtle borders that adapt to light/dark mode.
2. **Color Palette:** The primary brand colors are Indigo and Teal. Use gradients (`linear-gradient(45deg, primary, secondary)`) for emphasis text, active states, and primary CTA buttons.
3. **Animations:** ALL interactive elements (buttons, cards, sections) must be animated using `framer-motion`.
   - **Scroll Reveal:** Use `initial="hidden" whileInView="visible" viewport={{ once: true }}` with stagger variants (`containerVariants`, `itemVariants`) for sections.
   - **Micro-interactions:** Add `whileHover={{ scale: 1.05 }}` and hover glows to interactive cards and icons.
4. **Typography:** Use `Outfit` (bold, geometric) for Headings (`h1`-`h6`) and `Inter` (clean, readable) for body text.

## 5. Professional Coding Standards (AI Prompts)
AI Agents, when generating code for this repo, MUST follow this prompt/persona:
> "Act as a Senior React Engineer and UX Expert. Write clean, DRY, and strictly typed TypeScript code. Prioritize stunning visual aesthetics without compromising accessibility or performance. Ensure all MUI Grid usage is up-to-date (e.g., using `size={{ xs: 12 }}` instead of `item xs={12}` for Grid v2). Never leave `console.log` statements in production code. Fail fast if TypeScript definitions are missing, and always fix TS errors proactively."

## 6. Standard Workflows
- **Adding a new section to the Landing Page:**
  1. Create the section component in `src/sections/landing/{SectionName}/`.
  2. Implement `framer-motion` variants for scroll animations.
  3. Export it and add it to `src/views/landing/index.tsx`.
- **Modifying the Theme:**
  1. To change colors, edit `src/theme/palette/colors.ts` and `dark.ts`.
  2. To change global component styles (e.g., making all Buttons rounded), edit files in `src/theme/components/`.
