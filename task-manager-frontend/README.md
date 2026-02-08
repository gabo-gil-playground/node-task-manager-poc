# Task Manager Frontend

React SPA for the Task Manager POC. It talks to the GraphQL backend and lets you manage **users** and **tasks** (create, toggle completion, delete).

## Tech Stack

| Category   | Technology |
|-----------|------------|
| Framework | React 19 |
| Language  | TypeScript |
| Build     | Vite 7 |
| API client| Apollo Client 4, GraphQL |
| Styling   | Tailwind CSS 4 |
| Icons     | Lucide React |
| Notifications | React Hot Toast |
| Lint      | ESLint 9 |

## What You'll See

- **TaskFlow** UI: header, form to add tasks, and a list of tasks with actions (toggle complete, delete).
- **User management** (e.g. modal) to create/edit/delete users; tasks are assigned to users.
- Toasts for success/error feedback.
- Responsive layout with a clean, modern look (Tailwind).

The app expects the **backend** at **http://localhost:4000**. Start the backend first (see root or backend README).

## Configuration

### API URL

The GraphQL endpoint is set in `src/api/client.ts`:

```ts
uri: 'http://localhost:4000'
```

Change this if your backend runs on another host or port.

### Build / Dev

- **Dev server:** Vite default port is **5173** (or next available).
- **Preview:** `npm run preview` serves the production build locally.

No `.env` is required for basic local use; the API URL is hardcoded as above.

## Setup & Run (Local)

### 1. Install dependencies

```bash
cd task-manager-frontend
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

Vite will print the local URL (e.g. **http://localhost:5173**). Open it in the browser. Ensure the **task-manager-backend** is running at **http://localhost:4000**.

### 3. Build for production

```bash
npm run build
```

Output goes to `dist/`. To try it locally:

```bash
npm run preview
```

## Scripts

| Script   | Command              | Description |
|----------|----------------------|-------------|
| `dev`    | `vite`               | Start dev server with HMR. |
| `build`  | `tsc -b && vite build` | Type-check and build for production. |
| `preview`| `vite preview`       | Serve the production build. |
| `lint`   | `eslint .`           | Run ESLint. |

## Project Structure

```text
task-manager-frontend/
├── public/           # Static assets
├── src/
│   ├── api/
│   │   ├── client.ts   # Apollo Client (GraphQL endpoint)
│   │   └── queries.ts  # GraphQL operations
│   ├── components/
│   │   ├── AddTaskForm.tsx
│   │   ├── TaskList.tsx
│   │   ├── Modal.tsx
│   │   └── UserAdminModal.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## How to Test Locally (Full Flow)

1. **Start the backend** (from repo root or `task-manager-backend`):
   ```bash
   cd task-manager-backend
   npm install && npx prisma generate && npx prisma migrate deploy
   npm run dev
   ```
2. **Start the frontend** (in another terminal):
   ```bash
   cd task-manager-frontend
   npm install
   npm run dev
   ```
3. Open **http://localhost:5173** (or the URL Vite shows).
4. Create a user (if the UI has user admin), then create tasks and use toggle/delete to verify everything works.

If the backend is not running, the UI will show errors when loading or mutating data; check the browser console and ensure the backend is up at **http://localhost:4000**.
