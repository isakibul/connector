# PUB Connector ✨
## Upskill By Harnessing the Power of Community!

PUB Connector bridges Pundra University students with experienced seniors, alumni mentors, curated learning tracks, and campus job opportunities.

## Stack
- **Backend (Root):** Express 4, TypeScript (`tsx`), MySQL 8 (`mysql2/promise`), JWT Auth, Helmet, Rate Limiting
- **Frontend (`client/`):** Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Infrastructure:** Docker Compose (MySQL 8 on `:3307` + Adminer on `:8084`)

## Quick Start

### 1. Start MySQL & Backend API
```bash
cp .env.example .env
docker compose up -d
npm install
npm run seed
npm run dev
```

### 2. Start Next.js Frontend
```bash
cd client
cp .env.example .env.local
npm install
npm run dev
```

Visit `http://localhost:3000` (API at `http://localhost:4000`, Adminer at `http://localhost:8084`).

## Seeded Accounts
- **Admin:** `admin@connectpub.edu` / `Admin@12345`
- **Student:** `student@connectpub.edu` / `Student@12345`

## API Endpoints
- `GET /health`
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/POST/PATCH/DELETE /api/seniors` (`?search=&industry=`)
- `GET/POST/PATCH/DELETE /api/opportunities` (`?search=&jobType=`)
- `GET/POST/PATCH/DELETE /api/resources` (`?search=&type=`)
- `POST /api/applications`, `GET/PATCH/DELETE /api/applications` (Admin)
- `GET /api/admin/stats` (Admin)
