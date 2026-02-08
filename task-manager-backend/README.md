# Task Manager Backend

GraphQL API for the Task Manager POC. Built with **Apollo Server 5**, **Prisma 7** and **SQLite**.

## Tech Stack

| Category     | Technology |
|-------------|------------|
| Runtime     | Node.js (ESM) |
| Language   | TypeScript |
| API         | GraphQL (Apollo Server 5) |
| ORM / DB    | Prisma 7, SQLite via `@prisma/adapter-better-sqlite3` |
| Dev         | tsx (watch), TypeScript 5.9 |

## What It Provides

- **Models:** `User` (id, name, email) and `Task` (id, title, description, completed, userId).
- **Queries:** `tasks`, `users`.
- **Mutations:** `createTask`, `deleteTask`, `toggleTask`, `createUser`, `updateUser`, `deleteUser`.
- **GraphQL endpoint:** `http://localhost:4000` (POST for queries/mutations; GET opens Apollo Sandbox in the browser).

## Configuration

### Environment

Create a `.env` file in `task-manager-backend` (optional):

```env
DATABASE_URL="file:./dev.db"
```

- If omitted, the app falls back to `file:./dev.db` for the Prisma adapter.
- `prisma.config.ts` uses `DATABASE_URL` for migrations; if you run Prisma CLI commands, set this or ensure the default path is correct.

### Database

- **Provider:** SQLite.
- **Default file:** `./dev.db` in the backend root.
- Schema and migrations live in `prisma/`.

## Setup & Run (Local)

### 1. Install dependencies

```bash
cd task-manager-backend
npm install
```

### 2. Generate Prisma Client

```bash
npx prisma generate
```

### 3. Apply migrations

```bash
npx prisma migrate deploy
```

For a fresh DB you can use:

```bash
npx prisma migrate dev
```

### 4. Start the server

```bash
npm run dev
```

The server runs with `tsx watch src/index.ts` and listens on **port 4000**. You should see:

```text
🚀 Server ready at http://localhost:4000
```

Open **http://localhost:4000** in the browser to use **Apollo Sandbox** and run GraphQL queries/mutations.

## Scripts

| Script   | Command                  | Description |
|----------|--------------------------|-------------|
| `dev`    | `tsx watch src/index.ts` | Start server with hot reload. |
| `test`   | (placeholder)            | No tests configured. |

## Example GraphQL Operations

**Query all tasks (with author):**

```graphql
query {
  tasks {
    id
    title
    description
    completed
    author { id name email }
  }
}
```

**Create a user:**

```graphql
mutation {
  createUser(name: "Jane", email: "jane@example.com") {
    id
    name
    email
  }
}
```

**Create a task:**

```graphql
mutation {
  createTask(input: { title: "My first task", description: "Optional", userId: 1 }) {
    id
    title
    completed
  }
}
```

**Toggle task completion:**

```graphql
mutation {
  toggleTask(id: "1", completed: true) {
    id
    completed
  }
}
```

## Project Structure

```text
task-manager-backend/
├── prisma/
│   ├── schema.prisma      # Models and datasource
│   └── migrations/        # SQL migrations
├── src/
│   ├── index.ts           # Apollo Server bootstrap (port 4000)
│   ├── graphql/
│   │   ├── typeDef.ts     # GraphQL schema
│   │   └── resolver.ts    # Resolvers
│   ├── lib/
│   │   └── prisma.ts      # Prisma client + SQLite adapter
│   └── service/
│       └── task.service.ts # Business logic
├── prisma.config.ts       # Prisma config (schema, migrations, DATABASE_URL)
├── package.json
└── tsconfig.json
```

## Notes

- The Prisma client is generated to `src/generated/prisma`. Do not edit that folder; run `npx prisma generate` after schema changes.
- The frontend expects the backend at **http://localhost:4000**; change the API URL in the frontend if you use a different host/port.
