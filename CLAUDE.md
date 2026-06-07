# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

This repository is **pre-implementation**. The only file is `project-scope.md`, the authoritative spec for a gym routine app to be built. No code, `package.json`, or git history exists yet. When implementing, follow the build order in `project-scope.md` and keep that document and this file in sync as decisions are made.

## What this app is

Full-stack gym routine app. The backend serves an exercise catalog **proxied from ExerciseDB (RapidAPI)** and generates personalised workout routines from a user profile. The frontend consumes only the backend.

```
Frontend ⇄ Backend API ⇄ PostgreSQL (users, routines, routine_exercises)
                  ↓
            ExerciseDB API (RapidAPI)
```

## Non-negotiable rules

- **The RapidAPI key lives only on the backend.** The frontend never calls ExerciseDB directly. Every exercise list, detail, and GIF flows through `/api/exercises*`.
- **The key must never appear in the frontend or in git history.** Treat the key currently in shared docs as leaked — rotate before use.
- **Single-user MVP, but multi-user-shaped.** One demo user is seeded (`id = 1`). A `currentUser` middleware sets `req.userId = 1` for every handler. Schema and routes are already designed for multi-user — when auth is added, **only the middleware changes**. Do not hardcode `userId = 1` anywhere except that middleware.

## Architecture notes that span files

- **ExerciseDB is the source of truth for reference data.** `exercise_id` in the DB is a text id from ExerciseDB, not a local integer. Body-parts / equipment / targets lists are slow-changing and served from a **24h in-memory cache**; upstream failures map to **502**.
- **`equipment_access` validation is dynamic.** Valid values for the `equipment_access[]` enum are whatever `/exercises/equipment` returns — not a hardcoded list.
- **Recommendations generate but never persist.** `POST /recommendations` returns a generated routine for preview/re-roll; the frontend saves it via a separate `POST /routines`. Missing fields in the request fall back to the user's profile. If the equipment filter empties the candidate pool → **422**.
- **Nested exercise routes use the row id, not the ExerciseDB id.** In `/routines/:id/exercises/:exerciseRowId`, `:exerciseRowId` is `routine_exercises.id`. Always verify the routine belongs to the current user (404 otherwise).
- **`routine_exercises` cascades** on routine delete (`ON DELETE CASCADE`).

## Error and status conventions

- Status codes: `200` ok · `201` created · `204` deleted · `400` bad input · `404` missing · `422` can't generate · `502` ExerciseDB failed.
- All errors share one shape via a single `errorHandler` middleware: `{ "error": "code", "message": "human readable" }`.
- Validation enums: `level` = beginner|intermediate|advanced; `goal` = strength|hypertrophy|endurance|weight_loss.

## Recommendation rules (the differentiating logic)

By **level** → exercises/session + sets: beginner 4–6 / 2–3; intermediate 6–8 / 3–4; advanced 8–10 / 4–5.
By **goal** → reps + rest: strength 3–5 / 120–180s; hypertrophy 8–12 / 60–90s; endurance 15–20 / 30–45s; weight_loss 12–15 / 30–45s (prefer compound). Filter candidates by `equipment_access` first.

## Stack

- **Backend**: Node.js + Express, PostgreSQL + Prisma (or raw `pg`), zod (validation), axios (ExerciseDB), dotenv, cors.
- **Frontend**: React + TypeScript, Vite, Tailwind CSS, React Router, TanStack Query (server state for `/api/*`), axios/fetch. zod schemas shared with the backend where practical.

## Layout (monorepo: `/backend` and `/frontend`)

See `project-scope.md` for the full intended file tree and the complete endpoint list. Key directories:
- Backend: `src/routes`, `src/controllers`, `src/services` (`exerciseDb.service.js`, `recommendation.service.js`), `src/middleware` (`errorHandler`, `currentUser`, `validate`).
- Frontend: `src/api` (typed wrappers per resource), `src/hooks` (TanStack Query), `src/pages`, `src/components`, `src/lib`.

## Environment

Never commit `.env`; ship `.env.example` per package.
- Backend: `PORT`, `DATABASE_URL`, `RAPIDAPI_KEY`, `RAPIDAPI_HOST=exercisedb.p.rapidapi.com`, `CORS_ORIGIN=http://localhost:5173`.
- Frontend: `VITE_API_URL=http://localhost:3000/api`.

## Build & test commands

No tooling is set up yet. As packages are scaffolded, record the actual scripts here. Expected once built:
- Backend dev server: `npm run dev` in `/backend` (Express on `PORT`, default 3000).
- Frontend dev server: `npm run dev` in `/frontend` (Vite on 5173).
- Tests: ≥1 integration test per backend resource (happy path + one error). Record the runner and single-test invocation here once chosen.

## Definition of done

Every documented endpoint returns its documented status codes; RapidAPI key absent from frontend and git history; full user flow works end-to-end (view → update profile → browse exercises → build routine → generate recommendation → save); ≥1 integration test per backend resource; a README per package taking a contributor from clone to running app in <5 minutes.
