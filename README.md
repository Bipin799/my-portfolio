# Bipin Prajapati - Portfolio & Workspace

Modern frontend engineering portfolio and dashboard application built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, and **shadcn/ui**.

## 🛠 Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) + Radix UI Primitives
- **Styling:** Tailwind CSS (with Glassmorphism utilities & CSS variables)
- **Icons:** Lucide React + custom scalable SVGs
- **Animations:** Framer Motion
- **State Management:** Redux Toolkit (data) & React Context (theme state)
- **Routing:** React Router DOM v7

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
```

## 📁 Project Structure

```text
src/
├── assets/         # Static assets, images, icons, and resume PDF
├── components/     # Reusable layout & common components
│   ├── ui/         # shadcn/ui primitives (button, card, badge, input, etc.)
│   └── icons/      # Custom SVG icons
├── contexts/       # Theme context (Light/Dark + Color Presets)
├── hooks/          # Custom React hooks
├── lib/            # Utility functions (cn helper)
├── routes/         # Application router and protected routes
├── sections/       # Landing page sections (Home, About, Skills, Gallery, Contact)
├── store/          # Redux store & slices
└── views/          # Page views (Landing, Auth, Dashboard)
```
