# Todo List App

A full stack Next.js Todo application with JWT-based authentication, Prisma ORM, SQLite, and Tailwind CSS.

## Project structure

- `app/` — Next.js App Router pages and API route handlers
- `lib/` — reusable database and authentication helpers
- `prisma/` — Prisma schema definition
- `.env` — local database and JWT secret settings

## Setup

1. Install dependencies:

```bash
npm install
```

2. Generate Prisma client:

```bash
npx prisma generate
```

3. Create the SQLite database and apply the schema:

```bash
npx prisma migrate dev --name init
```

4. Start the app:

```bash
npm run dev
```

5. Open http://localhost:3000

## App pages

- `/` — landing page with links to login and register
- `/login` — login form
- `/register` — user registration
- `/dashboard` — protected todo dashboard (client-side auth check)

## Authentication

Authentication is handled via JWT tokens stored in HTTP-only cookies. The dashboard page checks authentication on load and redirects to login if not authenticated.

## Notes

- Authentication is JWT-based and stored in an HTTP-only cookie.
- Todos are scoped to the authenticated user.
- Passwords are hashed securely with bcrypt.
