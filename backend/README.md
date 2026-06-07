# Gym Routine App — Backend

Node.js + Express API that proxies ExerciseDB and manages workout routines.

## Prerequisites

- Node.js 18+
- PostgreSQL running locally (or a hosted instance)
- A RapidAPI key for [ExerciseDB](https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env — fill in DATABASE_URL and RAPIDAPI_KEY

# 3. Run database migrations
npm run db:migrate

# 4. Seed the demo user
npm run db:seed

# 5. Start the dev server
npm run dev
```

The API will be available at `http://localhost:3000`.

## Verify

```
GET http://localhost:3000/api/health  →  { "status": "ok" }
```

## Key scripts

| Script | Description |
|---|---|
| `npm run dev` | Start with nodemon (auto-restart) |
| `npm start` | Production start |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed demo user (id=1) |
| `npm run db:generate` | Regenerate Prisma client |

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/profile` | Get user profile |
| PATCH | `/api/profile` | Update profile |
| GET | `/api/exercises` | List exercises (filter by bodyPart/equipment/target/search) |
| GET | `/api/exercises/body-parts` | List body parts |
| GET | `/api/exercises/equipment` | List equipment |
| GET | `/api/exercises/targets` | List targets |
| GET | `/api/exercises/:id` | Get exercise by id |
| GET | `/api/exercises/:id/image` | Stream exercise GIF |
| GET | `/api/routines` | List user routines |
| POST | `/api/routines` | Create routine |
| GET | `/api/routines/:id` | Get routine |
| PATCH | `/api/routines/:id` | Update routine |
| DELETE | `/api/routines/:id` | Delete routine |
| POST | `/api/routines/:id/exercises` | Add exercise to routine |
| PATCH | `/api/routines/:id/exercises/:exerciseRowId` | Update exercise row |
| DELETE | `/api/routines/:id/exercises/:exerciseRowId` | Remove exercise from routine |
| POST | `/api/recommendations` | Generate (not save) a routine recommendation |
