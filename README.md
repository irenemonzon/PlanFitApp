# PlanFit

A full-stack gym routine planner. Browse thousands of exercises from the ExerciseDB catalog, build custom workout routines, and get AI-generated routine recommendations tailored to your fitness level, goal, and available equipment.

---

## Architecture

```
Browser (React) ⇄ Backend API (Express) ⇄ PostgreSQL
                          ↓
                   ExerciseDB (RapidAPI)
```

The frontend never calls ExerciseDB directly — all exercise data is proxied through the backend, keeping the RapidAPI key server-side only.

---

## Features

- **Exercise browser** — search and filter the full ExerciseDB catalog by body part, target muscle, and equipment; view animated GIFs, instructions, and secondary muscles in a detail modal
- **Routine builder** — create named routines, add/remove exercises, and configure sets, reps, and rest time per exercise
- **Profile** — set your fitness level (beginner / intermediate / advanced), goal (strength / hypertrophy / endurance / weight loss), and equipment access
- **AI recommendations** — generate a personalised routine based on your profile; preview it before optionally saving it

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, TanStack Query v5 |
| Backend | Node.js, Express 5, ESM |
| Database | PostgreSQL, Prisma 7 (with `@prisma/adapter-pg`) |
| Validation | Zod v4 |
| External API | ExerciseDB via RapidAPI |

---

## Prerequisites

- **Node.js** v18+
- **PostgreSQL** running locally (or a remote connection string)
- A **RapidAPI** account with access to the [ExerciseDB API](https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb)

---

## Getting Started

### 1. Clone the repo

```bash
git clone <repo-url>
cd PlanFitAPP
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and fill in your values:

```env
PORT=3000
DATABASE_URL=postgresql://user:pass@localhost:5432/planfit
RAPIDAPI_KEY=your_rapidapi_key_here
RAPIDAPI_HOST=exercisedb.p.rapidapi.com
CORS_ORIGIN=http://localhost:5173
```

Run database migrations and seed the demo user:

```bash
npm run db:migrate   # creates tables: User, Routine, RoutineExercise
npm run db:seed      # inserts demo user (id=1)
```

Start the backend dev server:

```bash
npm run dev          # http://localhost:3000
```

### 3. Frontend setup

```bash
cd ../frontend
npm install
npm run dev          # http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

### Backend (`backend/`)

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot-reload (nodemon) |
| `npm start` | Start production server |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed demo user (id=1) |
| `npm run db:generate` | Regenerate Prisma client after schema changes |

### Frontend (`frontend/`)

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## API Overview

All endpoints are prefixed with `/api`. Interactive docs are available at `http://localhost:3000/api/docs` (Swagger UI).

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/auth/token` | Get or create an API token for the demo user |
| `GET` | `/api/exercises` | List exercises (supports `bodyPart`, `target`, `equipment` filters) |
| `GET` | `/api/exercises/:id` | Get a single exercise |
| `GET` | `/api/profile` | Get the current user's profile |
| `PATCH` | `/api/profile` | Update level, goal, or equipment access |
| `GET` | `/api/routines` | List all routines |
| `POST` | `/api/routines` | Create a new routine |
| `GET` | `/api/routines/:id` | Get a routine with its exercises |
| `DELETE` | `/api/routines/:id` | Delete a routine |
| `POST` | `/api/routines/:id/exercises` | Add an exercise to a routine |
| `PATCH` | `/api/routines/:id/exercises/:exerciseRowId` | Update sets/reps/rest for an exercise |
| `DELETE` | `/api/routines/:id/exercises/:exerciseRowId` | Remove an exercise from a routine |
| `POST` | `/api/routines/recommendations` | Generate a routine recommendation (not saved) |

---

## Database Schema

```
User
  id            Int       (PK)
  email         String    (unique)
  level         String
  goal          String
  equipmentAccess String[]
  apiKey        String    (unique, UUID)
  routines      Routine[]

Routine
  id        Int  (PK)
  userId    Int  (FK → User)
  name      String
  exercises RoutineExercise[]

RoutineExercise
  id          Int    (PK)
  routineId   Int    (FK → Routine, cascade delete)
  exerciseId  String (ExerciseDB text id, e.g. "0001")
  sets        Int
  reps        Int
  restSeconds Int
  position    Int
```

---

## Project Structure

```
PlanFitAPP/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── prisma.config.ts
│   │   └── seed.js
│   └── src/
│       ├── server.js
│       ├── app.js
│       ├── config/         # env validation, swagger
│       ├── db/             # Prisma client singleton
│       ├── middleware/     # currentUser, errorHandler, validate
│       ├── utils/          # AppError helpers
│       ├── lib/            # Zod schemas
│       ├── routes/
│       ├── controllers/
│       └── services/       # exerciseDb.service.js, recommendation.service.js
└── frontend/
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── api/            # typed axios wrappers
        ├── types/          # shared TypeScript types
        ├── hooks/          # TanStack Query hooks
        ├── components/     # reusable UI components
        └── pages/
            ├── ExercisesPage.tsx
            ├── ProfilePage.tsx
            ├── RoutinesPage.tsx
            └── RoutineEditorPage.tsx
```

---

## Notes

- This is a **single-user MVP**. The demo user (`id=1`) is created by the seed script. `src/middleware/currentUser.js` sets `req.userId = 1` — the only place the id is hardcoded. Adding real authentication only requires replacing this middleware.
- `exercise_id` stored in `routine_exercises` is ExerciseDB's own text identifier (e.g. `"0001"`), not a local integer.
- Routine recommendations are generated on the fly and not persisted — save them explicitly via the UI if you want to keep them.
