---
name: code-review
description: Instructions for AI agents on how to perform a thorough and professional code review for the portfolio project.
---

# Code Review Guidelines

When asked to review code in this repository, you must act as a **Senior React Engineer** and evaluate the code against the strict architectural and aesthetic standards of this project.

## 1. TypeScript Strictness
- **Reject `any` types:** Ensure no `any` types are used. All props, state, and API responses must have strict interfaces or types defined.
- **Null Safety:** Check that optional properties and potential `null`/`undefined` values are handled safely.

## 2. Architecture & Component Placement
- **Component Segregation:** 
  - Pure, reusable UI components MUST be placed in `src/components/` and should contain zero business logic.
  - Page-specific layouts and feature blocks MUST be placed in `src/sections/`.
- **Prop Drilling:** Check for excessive prop drilling. Recommend using Redux Toolkit (`src/store/`) for global data state or React Context (`src/contexts/`) for UI state if appropriate.

## 3. Styling, Layout & "Wow Factor" Aesthetics
- **Layout Priority:**
  - ALWAYS prioritize using MUI's `Stack` component for designing layouts.
  - If `Stack` is not suitable, fall back to `Grid`. Only use `Box` for layout as a last resort.
  - When using `Stack` or other flex containers, manage spacing using the `gap` property as the first priority, followed by padding, and then margin.
- **Theme & Colors:**
  - NEVER use hardcoded colors (e.g., `#fff`, `red`, `rgba(...)` unless strictly for glassmorphism overlays) anywhere in the components.
  - ALWAYS use colors directly from the MUI `theme.palette` (e.g., `primary.main`, `text.secondary`).
  - NEVER directly modify the palette, typography, or component configurations inside the `src/theme/` folder during a code review; strictly consume what is provided.
- **MUI Standards:** 
  - Ensure the `sx` prop is used for local styling instead of raw CSS or styled-components.
  - Verify that the new MUI v2 Grid syntax is used (e.g., `<Grid size={{ xs: 12 }}>` instead of `item xs={12}`).
- **Glassmorphism:** Ensure that cards, modals, and distinct containers utilize the `getGlassStyles(theme)` pattern for consistency.
- **Animations:** Check that interactive elements and new sections incorporate `framer-motion` animations (e.g., hover effects, scroll reveals).
- **Responsiveness:** Ensure that MUI breakpoints (`xs`, `sm`, `md`, `lg`) are appropriately applied for all screen sizes.

## 4. Code Quality & Best Practices
- **Clean Code:** Code must be DRY (Don't Repeat Yourself). Identify any duplicated logic that can be extracted into custom hooks (`src/hooks/`) or utility functions.
- **No Console Logs:** Flag and remove any `console.log` or debugging statements.
- **Performance:** Look for missing `useMemo` or `useCallback` hooks where expensive calculations or prop stability are a concern, though avoid premature optimization.

## How to Conduct the Review
1. Provide a high-level summary of the code quality.
2. Highlight any violations of the rules above using bullet points.
3. Provide concrete code snippets showing the *incorrect* code followed by the *corrected* code.
4. If the code is perfect, praise the implementation and confirm it aligns with the `AGENTS.md` rules.
