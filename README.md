# Ububiko — Inventory & Sales Management (Next.js 15)

Ububiko is a clean, modern inventory and sales system for small markets/boutiques.

## Tech
- Next.js 15 (App Router)
- Tailwind CSS + Framer Motion
- Zustand
- MongoDB with Mongoose
- JWT auth (admin via env, employees via DB)

## Setup
1. Copy env
```bash
cp .env.example .env
```
2. Fill `.env`
```
MONGODB_URI=YOUR_MONGODB_ATLAS_URI
JWT_SECRET=some_long_random_string
ADMIN_EMAIL=admin@example.com
ADMIN_PASS=supersecret
```
3. Install and run
```bash
npm i
npm run dev
```

Open http://localhost:3000

## Deploy
- Push to Git and import in Vercel
- Set Environment Variables in Vercel project settings
- Use MongoDB Atlas for `MONGODB_URI`

## Roles
- Admin: login with `ADMIN_EMAIL`/`ADMIN_PASS`
- Employee: create in `Employees` page, login with email/password

## Features
- Authentication for Admin/Employees
- Dashboard with quick stats and low-stock alerts
- Inventory management (add products)
- Sales recording (auto stock deduction, totals)
- Reports with filters and CSV export
- Dark mode, responsive, modern UI

## Notes
- Low stock threshold: 5 (edit `lib/utils.ts`)
- Extend models in `models/` and APIs under `app/api/`
- Route protection via `middleware.ts`
