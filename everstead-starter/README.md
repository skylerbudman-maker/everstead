# Everstead Starter (Next.js 14 + Prisma)

A minimal starter to deploy on Vercel with Postgres via Prisma.

## Local setup

1. Install deps:
   ```bash
   npm ci || npm install
   ```
2. Create a Postgres DB (Neon/Supabase) and set `DATABASE_URL` in `.env.local`.
3. Generate client & run migrations:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
4. Run the app:
   ```bash
   npm run dev
   ```

Open http://localhost:3000 and GET /api/health.

## Deploy

- Push to GitHub
- Import the repo into Vercel
- Set `DATABASE_URL` (Production + Preview) in Vercel env vars
- Deploy
