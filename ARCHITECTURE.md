# Portfolio & Workspace — Full-Stack Next.js App

This repository is now a unified **Next.js App Router** full-stack project managing both frontend UI and backend API routes together in one codebase.

---

## Request Flow

```text
Client component (src/views/*)
  -> RTK Query mutation/query (src/store/api/api-slice.ts)
  -> Next.js Route Handler (src/app/api/**/route.ts)
  -> authenticate and authorize (src/server/lib/auth.ts)
  -> validate input with Zod (src/server/validators/*)
  -> service / business rules (src/server/services/*)
  -> repository / database access (src/server/repositories/*)
  -> Prisma (src/server/lib/prisma.ts)
  -> PostgreSQL (prisma/schema.prisma)
  -> consistent HTTP response (src/server/lib/response.ts)
  -> RTK Query cache invalidation / refetch
  -> updated UI
```

---

## Key Paths

```text
prisma/
├── schema.prisma          # PostgreSQL models: User, UserSettings, Order
└── seed.ts                # Optional sample users & orders

src/
├── app/                   # Next.js App Router pages, layouts & API Route Handlers
│   ├── layout.tsx         # Root layout (fonts, metadata, providers)
│   ├── page.tsx           # Public portfolio landing page
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── dashboard/         # Protected dashboard layout & pages
│   └── api/               # Backend Route Handlers
│       ├── health/
│       ├── auth/{login,register,me,logout,password}/
│       ├── settings/
│       ├── users/
│       └── orders/{,[id],[id]/status}/
├── server/                # Backend-only layered architecture
│   ├── lib/               # env, prisma, errors, jwt, auth, response
│   ├── validators/        # Zod schemas
│   ├── repositories/      # Prisma queries
│   └── services/          # Business rules
├── store/api/api-slice.ts # RTK Query API slice (same-origin /api)
├── components/            # Shared UI & shadcn/@base-ui primitives
├── views/                 # Client view components
└── index.css              # Tailwind v4 theme & glassmorphism utilities
```

---

## Running Locally

```bash
npm install
cp .env.example .env       # Set DATABASE_URL and JWT_SECRET
npm run prisma:generate
npm run prisma:migrate     # Apply schema to PostgreSQL
npm run prisma:seed        # Optional: admin@example.com / Admin@1234
npm run dev                # http://localhost:3000 (frontend + /api routes)
```

Production build:

```bash
npm run build              # Runs prisma generate && next build
npm start                  # Runs Next.js production server on port 3000
```
