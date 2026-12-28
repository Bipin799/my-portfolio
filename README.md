# Bipin Prajapati — Portfolio & Workspace

A React frontend portfolio and dashboard built with React 19, TypeScript, Vite, Tailwind CSS v4, Base UI primitives, Redux Toolkit, and React Router.

## Requirements

- Node.js 24 (or a Vite 8-compatible supported Node.js release)
- npm
- A backend implementing the API contract below for login, registration, orders, and users

## Getting started

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

3. Set `VITE_API_BASE_URL` to your backend API base URL. The default `/api` assumes the frontend and backend are served from the same origin or that the development server is configured to proxy `/api`.

4. Start the frontend:

   ```bash
   npm start
   ```

5. Create a production build:

   ```bash
   npm run build
   ```

## Backend API contract

This repository contains the frontend only. It does not include a backend, database, user store, or server-side authentication implementation. The dashboard requires a backend for real data.

The frontend expects these endpoints relative to `VITE_API_BASE_URL`:

| Method | Endpoint         | Expected response                                      |
| ------ | ---------------- | ------------------------------------------------------ |
| POST   | `/auth/login`    | `{ "user": { "id": "…", "name": "…", "email": "…" } }` |
| POST   | `/auth/register` | Successful response when the account is created        |
| GET    | `/auth/me`       | `{ "user": { "id": "…", "name": "…", "email": "…" } }` |
| POST   | `/auth/logout`   | Successful response after invalidating the session     |
| GET    | `/orders`        | An array of orders or `{ "orders": [...] }`            |
| GET    | `/users`         | An array of users or `{ "users": [...] }`              |

### Authentication security

- The backend must set and clear an `HttpOnly`, `Secure`, appropriately `SameSite` session cookie.
- The frontend sends requests with credentials enabled and does not store access tokens or passwords in `localStorage`.
- For cross-origin deployments, configure the backend CORS allowlist for the exact frontend origin and enable credentialed requests. Do not use wildcard origins with credentials.
- Protect state-changing cookie-authenticated endpoints against CSRF using an appropriate same-site policy and/or CSRF token.
- The backend must validate credentials, enforce authorization on protected resources, hash passwords, and rate-limit authentication endpoints. Frontend route guards are not server-side authorization.

## Dashboard data

Orders and users are fetched from the API. The analytics screen is explicitly a UI preview until a real analytics endpoint is implemented; its chart values are illustrative and must not be treated as production metrics.

## Quality checks

```bash
npm run lint
npm run build
```

GitHub Actions runs linting and the production build on pushes and pull requests targeting both `dev` and `master`.
