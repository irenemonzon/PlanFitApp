# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this app is

Full-stack gym routine app. The backend proxies the ExerciseDB catalog (RapidAPI) and generates personalised workout routines from a user profile. The frontend consumes only the backend — never ExerciseDB directly.

```
Frontend ⇄ Backend API ⇄ PostgreSQL (users, routines, routine_exercises)
                  ↓
            ExerciseDB API (RapidAPI)
```

## Running the app

```bash
# Backend (http://localhost:3000)
cd backend
npm run dev

# Frontend (http://localhost:5173)
cd frontend
npm run dev
```

**First-time setup (backend):**
```bash
cd backend
cp .env.example .env   # fill in DATABASE_URL and RAPIDAPI_KEY
npm run db:migrate     # creates the 3 tables
npm run db:seed        # inserts demo user id=1
npm run dev
```

## Stack

**Backend** — `backend/`
- Node.js + Express 5 (ESM, `"type": "module"`)
- PostgreSQL + Prisma 7 (`prisma-client-js` generator → `node_modules/@prisma/client`)
- Prisma 7 requires a driver adapter: `PrismaPg` from `@prisma/adapter-pg` passed to `PrismaClient({ adapter })`. The datasource `url` is NOT in `schema.prisma` — it is in `prisma.config.ts` (CLI) and via `process.env.DATABASE_URL` in `src/db/client.js` (runtime).
- zod v4 (validation), axios (ExerciseDB proxy), dotenv, cors

**Frontend** — `frontend/`
- React 19 + TypeScript, Vite, Tailwind CSS v4 (via `@tailwindcss/vite` plugin — no `tailwind.config` file)
- React Router v7, TanStack Query v5, axios

## Key architecture rules

- **RapidAPI key lives only on the backend.** The frontend never calls ExerciseDB. `.env` is gitignored; only `.env.example` is committed.
- **Single-user MVP, multi-user-shaped.** Demo user `id=1` is seeded. `src/middleware/currentUser.js` sets `req.userId = 1` — this is the **only** place the id is hardcoded. When auth is added, only this middleware changes.
- **`exercise_id` is ExerciseDB's text id**, not a local integer (e.g. `"0001"`).
- **Nested exercise routes use `routine_exercises.id`** (the row id), not the ExerciseDB id. `DELETE /routines/:id/exercises/:exerciseRowId` — always verify the parent routine belongs to `req.userId` (404 otherwise).
- **`routine_exercises` cascades** on routine delete (`onDelete: Cascade` in schema).
- **Recommendations never persist.** `POST /recommendations` generates and returns a routine; the frontend saves it via a separate `POST /routines`.
- **All exercises are returned without a limit** (`limit=0` passed to ExerciseDB). Do not re-add a default limit to `listExercises`.
- **Express 5 catches async errors natively** — no `asyncHandler` wrapper needed on route handlers.

## Error conventions

All errors: `{ "error": "code", "message": "human readable" }` via `src/middleware/errorHandler.js`.

| Status | When |
|---|---|
| 400 | Bad input / validation failure |
| 404 | Resource not found or doesn't belong to user |
| 422 | Can't generate (empty equipment pool) |
| 502 | ExerciseDB upstream failed |

Error helpers in `src/utils/errors.js`: `badRequest`, `notFound`, `unprocessable`, `badGateway`.

## Recommendation logic (`src/services/recommendation.service.js`)

By **level** → exercise count + sets: beginner 4–6/2–3 · intermediate 6–8/3–4 · advanced 8–10/4–5.
By **goal** → reps + rest: strength 3–5/120–180s · hypertrophy 8–12/60–90s · endurance 15–20/30–45s · weight_loss 12–15/30–45s (prefers compound). Candidates filtered by `equipment_access`; empty pool → 422.

## Backend file map

```
src/
  server.js                  # app.listen
  app.js                     # Express setup, all routes mounted, errorHandler last
  config/env.js              # zod-validated env vars (fail-fast on missing)
  db/client.js               # singleton PrismaClient with PrismaPg adapter
  middleware/
    currentUser.js           # sets req.userId = 1
    errorHandler.js          # single error shape
    validate.js              # validateBody(schema) / validateQuery(schema)
  utils/errors.js            # AppError + helpers
  lib/schemas.js             # zod schemas (enums, profile patch, routine, recommendation)
  routes/                    # thin — just mounts controllers
  controllers/               # request/response logic
  services/
    exerciseDb.service.js    # axios client to ExerciseDB; all upstream errors → 502
    recommendation.service.js
prisma/
  schema.prisma              # User, Routine, RoutineExercise models
  seed.js                    # upserts demo user id=1
  prisma.config.ts           # Prisma 7 CLI config (datasource URL for migrations)
```

## Frontend file map

```
src/
  main.tsx        # BrowserRouter + QueryClientProvider
  App.tsx         # nav + Routes
  api/            # typed axios wrappers (client.ts, exercises.ts, routines.ts, profile.ts, recommendations.ts)
  types/index.ts  # shared TS types (User, Exercise, Routine, Recommendation, …)
  hooks/          # TanStack Query hooks (useExercises, useProfile, useRoutines, useRecommendation, …)
  pages/
    ExercisesPage.tsx       # filter + grid + detail modal (instructions, secondary muscles)
    ProfilePage.tsx         # level/goal/equipment editor
    RoutinesPage.tsx        # list + create + delete
    RoutineEditorPage.tsx   # add/remove exercises with inline picker
    RecommendationPage.tsx  # generate → preview → save as routine
```

## Environment variables

**Backend** (`backend/.env`):
```
PORT=3000
DATABASE_URL=postgresql://user:pass@localhost:5432/gym_app
RAPIDAPI_KEY=...
RAPIDAPI_HOST=exercisedb.p.rapidapi.com
CORS_ORIGIN=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```
VITE_API_URL=http://localhost:3000/api
```

## Deferred (not yet implemented)

- 24h in-memory cache for `/exercises/body-parts`, `/exercises/equipment`, `/exercises/targets`
- Backend integration tests (Jest + supertest)
- Auth (adding it only requires replacing `src/middleware/currentUser.js`)
