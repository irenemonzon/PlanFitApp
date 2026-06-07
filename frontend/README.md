# Gym Routine App — Frontend

React + TypeScript + Vite frontend for the gym routine app.

## Prerequisites

- Node.js 18+
- Backend running on `http://localhost:3000` (see `../backend/README.md`)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (already set for local dev)
cp .env.example .env

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Pages

| Route | Description |
|---|---|
| `/exercises` | Browse & filter the exercise catalog, click to preview GIF |
| `/routines` | List routines, create new, delete |
| `/routines/:id` | Edit a routine — add/remove exercises |
| `/recommend` | Generate a routine based on your profile, save it |
| `/profile` | View and update level, goal, and equipment access |
