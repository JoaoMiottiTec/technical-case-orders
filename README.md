# Orders Intelligence — Technical Case

You have received a partially implemented fullstack application.

The API reads raw orders from a JSON file, runs a simple ETL process, and returns a summary for the dashboard.

The dashboard already consumes the API, but the numbers shown do not look reliable.

Your mission is to investigate the problem, fix the data processing where needed, and explain your decisions.

You may use the internet, documentation, AI, or any supporting tool.

Suggested time: 40 minutes.

It is not required to finish everything. We prioritize reasoning, clarity, debugging, and adaptability.

## Goal

Assess your ability to understand an unfamiliar project, debug inconsistent data, fix a simple fullstack flow, and explain technical decisions.

## Stack

- **Backend:** NestJS (TypeScript) — `apps/api`
- **Frontend:** Next.js App Router (TypeScript) — `apps/web`
- **Data:** local JSON file (no database)

## Installation

```bash
npm run install:all
```

Copy the frontend environment file:

```bash
cp apps/web/.env.example apps/web/.env.local
```

## How to run

From the project root:

```bash
npm run dev
```

This starts:

- NestJS API at [http://localhost:3001](http://localhost:3001)
- Next.js dashboard at [http://localhost:3000](http://localhost:3000)

To run separately:

```bash
npm run dev:api   # API only
npm run dev:web   # frontend only
```

## API endpoints

| Method | Route             | Description                                      |
|--------|-------------------|--------------------------------------------------|
| GET    | `/health`         | Health check — returns `{ "status": "ok" }`      |
| GET    | `/orders/raw`     | Returns raw orders from the JSON file            |
| GET    | `/orders/summary` | Returns processed orders and aggregated metrics  |

## What you need to do

### Tasks

1. Run the project locally.
2. Open the dashboard at [http://localhost:3000/dashboard](http://localhost:3000/dashboard).
3. Investigate why the displayed data does not look correct.
4. Fix the ETL in the backend (`apps/api/src/orders/orders.etl.ts`).
5. Make sure the dashboard displays the processed data correctly.
6. Explain what you fixed and what improvements you would make with more time.

### Inconsistent data

The file `apps/api/src/data/orders.raw.json` contains orders with varied formats for amount, status, email, date, and field names. Not every invalid record breaks the JSON — some are semantically inconsistent and require ETL handling.

### Evaluation

- Problem understanding
- Ability to investigate inconsistent data
- Proper use of documentation, research, and AI
- Solution organization
- Clarity of explanation
- Prioritization within the time limit

## Project structure

```txt
technical-case-orders-intelligence/
  apps/
    api/          # NestJS — ETL and endpoints
    web/          # Next.js — dashboard
```

## Tip

Start by inspecting the raw JSON (`GET /orders/raw`) and compare it with what the dashboard shows. The ETL lives in `apps/api/src/orders/orders.etl.ts`.
