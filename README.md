# Node Task Manager POC

A proof-of-concept **Task Manager** application built with Node.js, GraphQL and React. It allows managing tasks and users through a GraphQL API and a modern web UI.

## What You'll Find

- **task-manager-backend** — GraphQL API (Apollo Server) with SQLite/Prisma, TypeScript
- **task-manager-frontend** — React SPA (Vite + TypeScript) with Tailwind CSS, consuming the API

Tasks are tied to users; you can create users, then create and manage tasks (create, toggle complete, delete).

## Tech Stack

| Layer      | Technologies |
|-----------|--------------|
| **Backend** | Node.js, TypeScript, Apollo Server 5, GraphQL, Prisma 7, SQLite (better-sqlite3), tsx |
| **Frontend** | React 19, TypeScript, Vite 7, Apollo Client, Tailwind CSS 4, Lucide React, React Hot Toast |

## Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (or yarn/pnpm)

## Quick Start (Local)

### 1. Backend

```bash
cd task-manager-backend
npm install
```

Optional: create a `.env` file with `DATABASE_URL` if you want a custom DB path (default is `file:./dev.db`).

```bash
npx prisma generate
npx prisma migrate deploy
npm run dev
```

The GraphQL server will be at **http://localhost:4000**. You can open Apollo Sandbox at that URL to try queries and mutations.

### 2. Frontend

In a **new terminal**:

```bash
cd task-manager-frontend
npm install
npm run dev
```

The app will be at **http://localhost:5173** (or the port Vite prints). It expects the backend at `http://localhost:4000`.

### 3. Try It

1. Open the frontend in the browser.
2. Create a user (if the UI exposes user management).
3. Create tasks and toggle/delete them.

For more detail, configuration, and scripts, see:

- [task-manager-backend/README.md](./task-manager-backend/README.md)
- [task-manager-frontend/README.md](./task-manager-frontend/README.md)

## Project Structure

```
node-task-manager-poc/
├── task-manager-backend/   # GraphQL API
│   ├── prisma/             # Schema and migrations
│   └── src/                # Server, resolvers, services
├── task-manager-frontend/  # React app
│   └── src/                # Components, API client, styles
├── package.json
└── README.md
```

## License

See [LICENSE](./LICENSE).
