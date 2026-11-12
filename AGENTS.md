# Portfolio Project - AI Agent Guidelines & Architecture

This document serves as the master context and rulebook for any AI agent working on this repository. It defines the project's architecture, folder structure, design system, and professional coding standards.

## 1. Project Overview & Tech Stack
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite (`npm start` or `npm run build`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Base UI Primitives (`@base-ui/react`)
- **Class Merging Engine:** `cn` (the high-performance engine replacing `clsx` & `tailwind-merge`)
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom SVGs
- **State:** Redux Toolkit (Data state) + React Context (Theme state)
- **Routing:** React Router DOM v7

## 2. Directory Structure & Architecture
When adding or modifying code, adhere strictly to this folder structure:
- `/src/assets/`: Static files (images, icons, resumes).
- `/src/lib/`: Core helpers (`axios`, `storage`, `logger`).
- `/src/components/ui/`: **shadcn/ui reusable primitives** (`button.tsx`, `card.tsx`, `badge.tsx`, `input.tsx`, etc.) using `cn` directly from `'cn'`.
- `/src/store/`: Redux slices and store configuration.
- `/src/contexts/`: React Context providers (`theme-context.tsx`).
- `/src/hooks/`: Custom reusable React hooks.

## 3. Design System & Aesthetics
1. **Glassmorphism:** Use the reusable Tailwind utility `.glass-card` and `.glass-nav` classes (`backdrop-blur-md`, semi-transparent background, subtle borders).
2. **Color Palette:** The primary brand colors are Indigo, Blue, and Teal. Use gradients (`gradient-brand`, `bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-400`) for text accents and hero CTA buttons.
3. **Animations:** Interactive elements and section reveals use `framer-motion` (`initial="hidden" whileInView="visible"`).
4. **Typography:** `Outfit` for headings (`font-heading`) and `Inter` for body text (`font-sans`).
