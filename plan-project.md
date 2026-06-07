# Implementation Plan — Gym Routine App

## Context

The repository is greenfield: only `project-scope.md` (the authoritative spec) and `CLAUDE.md` exist. This document is the concrete, executable implementation plan for the full-stack gym routine app described in the scope.

The app is a full-stack gym routine builder: an Express backend proxies the ExerciseDB catalog (RapidAPI) and generates personalised routines; a React/Vite frontend consumes only the backend. MVP is single-user (seeded `id=1`) but schema/routes are multi-user-shaped so auth later changes only one middleware.

**Confirmed decisions:** Prisma (not raw pg) · Jest + supertest for backend tests · live ExerciseDB in dev, mocked in tests.

## Repo structure (monorepo)

```
PlanFitAPP/
  backend/
  frontend/
  project-scope.md   (exists)
  CLAUDE.md          (exists)
  plan-project.md    (this file)
  .gitignore         (root, ignores .env, node_modules, dist)
```

`git init` at root early so the leaked RapidAPI key never enters history (rotate key before first use; only ever store it in `backend/.env`, which is gitignored).

---

## Backend (`/backend`) — build in verifiable steps

Stack: Node + Express, Prisma + PostgreSQL, zod, axios, dotenv, cors. ESM (`"type": "module"`).

### Step 1 — Skeleton
- `npm init`; install express, cors, dotenv. Dev: nodemon. (jest + supertest installed later, in the final step.)
- `src/config/env.js` — load + validate required env with zod (`PORT`, `DATABASE_URL`, `RAPIDAPI_KEY`, `RAPIDAPI_HOST`, `CORS_ORIGIN`). Fail fast on missing.
- `src/app.js` — Express app: cors (origin from `CORS_ORIGIN`), json body parser, routes mounted under `/api`, then `errorHandler` last. `src/server.js` — `app.listen(PORT)`.
- `src/utils/errors.js` — `AppError(status, code, message)` + helpers (`badRequest`, `notFound`, `unprocessable`, `badGateway`).
- `src/middleware/errorHandler.js` — single handler emitting `{ error: code, message }` with correct status; maps unknown errors → 500.
- `src/routes/health.routes.js` — `GET /health` → `{ status: "ok" }`.
- **Verify:** `npm run dev`, `GET /api/health` → 200.

### Step 2 — DB, migrations, seed, currentUser
- `prisma/schema.prisma` — three models matching scope:
  - `User`: id, email (unique), level, goal, equipmentAccess `String[]`, createdAt.
  - `Routine`: id, userId FK, name, createdAt.
  - `RoutineExercise`: id, routineId FK (`onDelete: Cascade`), exerciseId (String — ExerciseDB id), sets, reps, restSeconds, position.
- `src/db/client.js` — singleton PrismaClient.
- `prisma/seed.js` — upsert demo user `id=1` (`demo@local`, beginner, hypertrophy, `['body weight','dumbbell']`). Wire `prisma db seed`.
- `src/middleware/currentUser.js` — sets `req.userId = 1`. **The only place the id is hardcoded.**
- **Verify:** `prisma migrate dev` + seed; user row exists.

### Step 3 — ExerciseDB service + `/exercises*`
- `src/services/exerciseDb.service.js` — axios instance with RapidAPI headers (key from env). Methods: list (bodyPart/equipment/target/search/limit/offset), getById, bodyParts, equipment, targets, image stream. Wrap upstream errors → `AppError(502, 'exercisedb_failed')`.
- `src/routes/exercises.routes.js` + controller — all scope endpoints incl. `GET /exercises/:id/image` (stream GIF, pipe upstream response). Reference lists (body-parts/equipment/targets) hit upstream directly for now; 24h caching is added in the final step.
- **Verify:** lists return data; bad upstream → 502.

### Step 4 — Profile
- `src/middleware/validate.js` — generic zod validator (body/query) → 400 on failure.
- `src/lib/schemas.js` — zod enums (`level`, `goal`) + profile patch schema. `equipment_access` validated dynamically against `/exercises/equipment` values (422/400 if invalid).
- `GET /profile`, `PATCH /profile` (controller reads `req.userId`).

### Step 5 — Routines CRUD
- `routines.routes.js` + controller: GET list, POST (optional nested exercises array), GET :id, PATCH :id, DELETE :id (204; cascade handles children). Every query scoped to `req.userId`; missing/foreign → 404.

### Step 6 — Nested routine exercises
- `POST/PATCH/DELETE /routines/:id/exercises[/:exerciseRowId]`. `:exerciseRowId` = `routine_exercises.id` (not ExerciseDB id). Verify parent routine belongs to user (404 otherwise).

### Step 7 — Recommendations (the differentiator)
- `src/services/recommendation.service.js` — pure function implementing scope rules:
  - level → exercise count + sets (beginner 4–6/2–3, intermediate 6–8/3–4, advanced 8–10/4–5).
  - goal → reps + rest (strength 3–5/120–180s, hypertrophy 8–12/60–90s, endurance 15–20/30–45s, weight_loss 12–15/30–45s prefer compound).
  - Pull candidates from ExerciseDB, filter by `equipment` (fallback to profile for missing fields). Empty pool → 422.
- `POST /recommendations` — **generates only, does not persist**; returns routine shape ready for `POST /routines`.

### Step 8 — README
- `backend/README.md`: clone → `.env` → migrate → seed → dev, <5 min.

> **Deferred to the Final step (per user):** the 24h reference-list cache and all tests. The app is fully usable end-to-end without them; add them last.

---

## Frontend (`/frontend`) — start once backend step 3 is up

Stack: Vite + React + TS, Tailwind, React Router, TanStack Query, axios. zod shared shapes where practical.

1. **Scaffold** — Vite react-ts, install + verify Tailwind (`index.css` directives), React Router shell with empty pages, TanStack Query provider in `main.tsx`. `VITE_API_URL` wired.
2. **API client** — `src/api/client.ts` (axios, baseURL from `VITE_API_URL`) + typed wrappers `exercises.ts`, `routines.ts`, `profile.ts`, `recommendations.ts`. `src/types/` matching backend responses. `src/hooks/` TanStack Query hooks.
3. **ExercisesPage** — list + filters (bodyPart/equipment/target) + pagination + GIF preview (via backend image route).
4. **ProfilePage** — read + edit level/goal/equipment.
5. **RoutinesPage + RoutineEditorPage** — list/create/edit (add/remove/reorder exercises)/delete.
6. **RecommendationPage** — call `/recommendations`, preview, re-roll, "Save as routine" → `POST /routines`.
7. **Polish** — loading/empty/error states, responsive layout. `frontend/README.md`.

---

## Final step — Cache + Tests (deferred per user)

Done last, once the full app works end-to-end:
- **24h cache** — `src/utils/cache.js` (tiny TTL map), applied to `/exercises/body-parts|equipment|targets` in the exercises controller.
- **Tests** — install jest + supertest. One backend integration test per resource (happy path + one error), mocking `exerciseDb.service` so they run offline; test DB or transaction rollback for Prisma. Backend is ESM → run Jest via `node --experimental-vm-modules` or babel-jest. Add `npm test` script.

---

## Cross-cutting conventions (from scope)

- Status codes: 200/201/204/400/404/422/502. All errors `{ error, message }` via one `errorHandler`.
- RapidAPI key backend-only; never in frontend or git.
- `.env.example` per package; never commit `.env`.

## Verification (end-to-end)

1. Backend: `npm run dev` → `GET /api/health` 200; exercises list returns data; bad id → 404; upstream down → 502.
2. Frontend: `npm run dev` (5173) against backend (3000). Walk the DoD flow: view profile → update → browse exercises → build routine manually → generate recommendation → save.
3. Confirm RapidAPI key absent from frontend bundle and from `git log`.
4. Final step only: `npm test` (backend) → all resource integration tests green (mocked ExerciseDB); reference lists served from cache on repeat calls.

## Suggested execution order

`git init` + root `.gitignore` → backend 1→2→3 → (frontend 1→2 in parallel) → backend 4→5→6→7 → frontend 3→6 → READMEs → **Final step (cache + tests)**.
