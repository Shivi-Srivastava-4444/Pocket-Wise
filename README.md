# POCKET-WISE

POCKET-WISE is a full-stack MERN children's financial literacy platform. It includes parent-supervised family management, child wallets and chores, virtual allowances and savings, an interactive academy, achievements, notifications, and a virtual investment simulator. All monetary values are integer virtual coins; no real money or securities are involved.

## Technology

- React 19, Vite, TypeScript, Tailwind CSS
- React Router, Axios, React Hook Form, Zod
- Recharts, Framer Motion, Lucide React
- Node.js, Express, TypeScript
- MongoDB and Mongoose
- JWT in secure HTTP-only cookies, bcrypt, Helmet, CORS, Zod validation

## Project structure

```text
Pocket-Wise/
  client/  # React application
  server/  # Express API
  prompts/
  package.json
```

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB local instance or MongoDB Atlas

## Installation

```powershell
npm install
npm install --prefix client
npm install --prefix server
npm install
```

Copy environment examples:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

Set `MONGODB_URI` to a local MongoDB URI or MongoDB Atlas connection string. Change both JWT secrets to long random values for non-development use.

## Seed demo data

```powershell
npm run seed
```

Demo accounts:

- Parent: `parent@pocketwise.demo` / `Parent123!`
- Child Maya: `maya` / `1234`
- Child Leo: `leo` / `1234`

The seed creates a demo family, child profiles, wallets, ledger entries, chores, allowances, savings goals, tracks, lessons, activities, badges, assets, portfolio data, and notifications.

## Running locally

Use two terminals:

```powershell
npm run dev --prefix server
npm run dev --prefix client
```

Or install root dependencies and run:

```powershell
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:5000/api/v1`
- Health check: `http://localhost:5000/health`

## Available API groups

- `/api/v1/auth` — register, login, refresh, logout, current user
- `/api/v1/families` — family and child management
- `/api/v1/chores` — chore assignment, submission, approval, rejection
- `/api/v1/wallet` — wallet and append-only transaction access
- `/api/v1/allowances` — allowance schedules
- `/api/v1/savings` — savings goals and deposits/withdrawals
- `/api/v1/academy` — tracks, courses, lessons, activities, progress
- `/api/v1/achievements` — badges and streaks
- `/api/v1/investments` — portfolio, educational assets, simulated orders
- `/api/v1/notifications` — in-app notification center
- `/api/v1/analytics` — parent and family analytics

## Security and financial invariants

- Parent and child roles are enforced by middleware.
- Family ownership is validated for family and child operations.
- Children cannot approve chores or submit balance-changing requests.
- Wallet balances use integer minor units; all balance changes append ledger entries.
- Chore rewards are one-time idempotent operations.
- Savings deposits and withdrawals validate available balances and goal limits.
- Simulated investment orders validate cash and holdings only on the server.
- Lesson rewards and badge awards prevent duplicate completion rewards.

## Build and verification

```powershell
npm run build --prefix server
npm run build --prefix client
npm run build
```

No MongoDB is required to compile the applications. API integration testing requires MongoDB and the environment variables described above.

## Deployment

### MongoDB Atlas

1. Create a cluster and database user.
2. Allow the backend deployment network.
3. Set `MONGODB_URI` to the Atlas connection string.

### Render backend

- Root directory: `server`
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Environment: copy variables from `server/.env.example`
- Set `NODE_ENV=production`
- Set `CLIENT_URL` to the frontend Vercel URL
- Set `PORT` as supplied by Render or omit it when using `process.env.PORT`

### Vercel frontend

- Root directory: `client`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_URL=https://<render-service>/api/v1`

Ensure the frontend and backend origins use matching HTTPS and cookie settings. Production HTTP-only cookies use `sameSite=none` and `secure=true`.
