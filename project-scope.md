Gym Routine App — Scope
====================================================

What it is
----------

Full-stack gym routine app. Backend serves an exercise catalog (proxied from **ExerciseDB / RapidAPI**) and generates personalised routines based on the user's profile. Frontend consumes that backend — it never talks to ExerciseDB directly.

Architecture
------------

Frontend ⇄ Backend API ⇄ PostgreSQL (users, routines, routine\_exercises)

                ↓

          ExerciseDB API (RapidAPI)

**Hard rule:** the RapidAPI key lives only on the backend. The frontend never calls ExerciseDB directly.

MVP mode: single-user, no auth
------------------------------

One demo user is seeded (id = 1). Every handler reads a hardcoded req.userId = 1 from a currentUser middleware. Schema and routes are already shaped for multi-user — when auth is added later, only the middleware changes.

Stack
-----

**Backend**

*   Node.js + Express
    
*   PostgreSQL + Prisma (or raw pg)
    
*   zod (validation), axios (ExerciseDB), dotenv, cors
    
*   In-memory 24h cache for slow-changing reference lists
    

**Frontend**

*   React + TypeScript
    
*   Vite (dev server / build)
    
*   Tailwind CSS (styling)
    
*   React Router (routing)
    
*   TanStack Query (server state / caching of /api/\* calls)
    
*   axios or native fetch for the API client
    
*   zod shared with backend for response/form validation (optional but recommended)
    

Database (3 tables)
-------------------

**users** — id, email, level, goal, equipment\_access text\[\], created\_at **routines** — id, user\_id FK, name, created\_at **routine\_exercises** — id, routine\_id FK ON DELETE CASCADE, exercise\_id (text, from ExerciseDB), sets, reps, rest\_seconds, position

Seed:

INSERT INTO users (id, email, level, goal, equipment\_access)

VALUES (1, 'demo@local', 'beginner', 'hypertrophy',

        ARRAY\['body weight', 'dumbbell'\]);

Endpoints (base /api)
---------------------

**Health** — GET /health

**Profile** (single-user)

*   GET /profile
    
*   PATCH /profile — body: { level?, goal?, equipment\_access? }
    

**Exercises** (proxy to ExerciseDB)

*   GET /exercises — query: bodyPart, equipment, target, search, limit, offset
    
*   GET /exercises/:id
    
*   GET /exercises/body-parts _(cache 24h)_
    
*   GET /exercises/equipment _(cache 24h)_
    
*   GET /exercises/targets _(cache 24h)_
    
*   GET /exercises/:id/image — streams the GIF
    

**Routines** (CRUD)

*   GET /routines
    
*   POST /routines — body: { name, exercises?: \[{ exercise\_id, sets, reps, rest\_seconds, position }\] }
    
*   GET /routines/:id
    
*   PATCH /routines/:id
    
*   DELETE /routines/:id
    

**Routine exercises** (nested — :exerciseRowId is the routine\_exercises.id, NOT the ExerciseDB id)

*   POST /routines/:id/exercises
    
*   PATCH /routines/:id/exercises/:exerciseRowId
    
*   DELETE /routines/:id/exercises/:exerciseRowId
    

**Recommendations**

*   POST /recommendations — body: { level?, goal?, equipment?, days\_per\_week? } (missing fields fall back to profile). **Does NOT save** — returns the generated routine so the frontend can preview/re-roll and then POST /routines if accepted.
    

Validation enums
----------------

*   level: beginner | intermediate | advanced
    
*   goal: strength | hypertrophy | endurance | weight\_loss
    
*   equipment\_access\[\]: must be values returned by /exercises/equipment
    

Recommendation rules (first cut)
--------------------------------

**By level** → exercises/session, sets:

*   beginner: 4–6 exercises, 2–3 sets
    
*   intermediate: 6–8 exercises, 3–4 sets
    
*   advanced: 8–10 exercises, 4–5 sets
    

**By goal** → reps, rest:

*   strength: 3–5 reps, 120–180s
    
*   hypertrophy: 8–12 reps, 60–90s
    
*   endurance: 15–20 reps, 30–45s
    
*   weight\_loss: 12–15 reps, 30–45s, prefer compound
    

Filter candidate exercises by equipment\_access. If filter empties the pool → 422.

Status codes & error shape
--------------------------

200 ok · 201 created · 204 deleted · 400 bad input · 404 missing · 422 can't generate · 502 ExerciseDB failed

All errors: { "error": "code", "message": "human readable" } via a single errorHandler middleware.

Env vars (.env.example)
-----------------------

PORT=3000

DATABASE\_URL=postgresql://user:pass@localhost:5432/gym\_app

RAPIDAPI\_KEY=...

RAPIDAPI\_HOST=exercisedb.p.rapidapi.com

CORS\_ORIGIN=http://localhost:5173

Never commit .env. The current RapidAPI key has been leaked in shared docs — **rotate it before starting**.

Build order (each step must be verifiable before the next)
----------------------------------------------------------

**Backend**

1.  Skeleton: npm init, Express, cors, dotenv, central errorHandler, GET /health.
    
2.  DB: migrations for the 3 tables, seed script, currentUser middleware (req.userId = 1).
    
3.  ExerciseDB service + all /exercises\* routes + 24h cache + upstream→502 mapping.
    
4.  /profile GET + PATCH with zod.
    
5.  /routines full CRUD (cascade on delete).
    
6.  Nested /routines/:id/exercises POST/PATCH/DELETE (verify routine belongs to user → 404 otherwise).
    
7.  /recommendations (rules above; generates only, does not persist).
    
8.  One integration test per resource (happy path + one error) + README.
    

After **step 5** the backend is already usable end-to-end manually. Step 7 is the differentiator.

**Frontend** (start in parallel once backend step 3 is up)

1.  Vite + React + TS scaffold, Tailwind installed and verified, React Router shell with empty pages.
    
2.  API client (src/api/) with typed wrappers, VITE\_API\_URL wired in, TanStack Query provider mounted.
    
3.  ExercisesPage — list, filters (bodyPart/equipment/target), pagination, GIF preview.
    
4.  ProfilePage — read + edit profile (level, goal, equipment).
    
5.  RoutinesPage + RoutineEditorPage — list, create, edit (add/remove/reorder exercises), delete.
    
6.  RecommendationPage — call /recommendations, preview, "Save as routine" → POST /routines.
    
7.  Loading / empty / error states, basic responsive layout.
    

Suggested project structure
---------------------------

Monorepo with two folders at the root (or two sibling repos — pick one and stick with it).

**Backend** (/backend)

src/

  server.js, app.js

  config/env.js

  db/{client.js, schema.prisma, seed.js}

  routes/{profile,exercises,routines,recommendations,health}.routes.js

  controllers/

  services/{exerciseDb.service.js, recommendation.service.js}

  middleware/{errorHandler.js, currentUser.js, validate.js}

  utils/errors.js

tests/

.env.example  .gitignore  package.json  README.md

**Frontend** (/frontend)

src/

  main.tsx, App.tsx

  api/

    client.ts              # axios/fetch instance, base URL from VITE\_API\_URL

    exercises.ts           # typed wrappers for /api/exercises\*

    routines.ts            # typed wrappers for /api/routines\*

    profile.ts

    recommendations.ts

  types/                   # shared TS types matching backend responses

  hooks/                   # useExercises, useRoutines, etc. (TanStack Query)

  pages/

    ExercisesPage.tsx

    RoutinesPage.tsx

    RoutineEditorPage.tsx

    ProfilePage.tsx

    RecommendationPage.tsx

  components/              # reusable UI (ExerciseCard, RoutineCard, ...)

  lib/                     # utils, zod schemas

  index.css                # Tailwind directives

tailwind.config.ts  vite.config.ts  tsconfig.json

.env.example  package.json

**Frontend env** (.env.example):

VITE\_API\_URL=http://localhost:3000/api

Out of scope (MVP)
------------------

Auth/registration, session logging, progress tracking, social/sharing, mobile app, payments.

Definition of done
------------------

*   Every endpoint above returns the documented status codes.
    
*   RapidAPI key never appears in frontend or git history.
    
*   Frontend user flow works end-to-end: view profile → update → browse exercises → build routine manually → generate recommendation → save.
    
*   ≥1 integration test per backend resource.
    
*   READMEs (one per package) take a new contributor from clone to running app in <5 minutes.