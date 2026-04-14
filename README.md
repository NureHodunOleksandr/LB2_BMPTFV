# Basic Social Network

A full-stack SPA lab project built with:

- Backend: Node.js + Express
- Frontend: React + Vite
- Data storage: local JSON file on the server
- Compression: gzip via `compression` middleware

## Project Structure

```text
.
├── client/
├── server/
├── .gitignore
└── README.md
```

## Run Locally

Open two terminals.

### 1. Install dependencies

```bash
cd server
npm install
```

```bash
cd client
npm install
```

### 2. Start the backend

```bash
cd server
npm run dev
```

The API runs on `http://localhost:5000`.

### 3. Start the frontend

```bash
cd client
npm run dev
```

The SPA runs on `http://localhost:5173`.

## Main API Routes

### Health

- `GET /api/health`

### Users

- `GET /api/users`
- `GET /api/users/:id`
- `GET /api/users/:id/friends`
- `POST /api/users/:id/friends`
- `DELETE /api/users/:id/friends/:friendId`
- `GET /api/users/search?q=alice`
- `GET /api/users/:id/posts`

### Posts

- `GET /api/posts`
- `GET /api/posts/:id`
- `POST /api/posts`
- `GET /api/posts/search?q=design`
- `POST /api/posts/:id/comments`

### Messages

- `GET /api/messages`
- `GET /api/messages?userId=1`
- `GET /api/messages/dialog/1/2`
- `POST /api/messages`

## Seed Data

The server ships with ready-to-use demo data:

- 5 users
- 10 posts
- comments under multiple posts
- friendship connections
- private messages between several users

## Notes

- The backend stores all app data in `server/src/data/db.json`.
- API responses are compressed with gzip when supported by the client.
- The frontend uses Vite proxying for `/api` requests during development.

