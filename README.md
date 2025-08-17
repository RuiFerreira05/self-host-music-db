# Self-Host Music DB

A minimal Node.js + Express + SQLite server to store and retrieve your own music files.

## Structure

- `server/src/app.js` – Express app wiring (middleware, routes, error handling)
- `server/src/server.js` – Server entry point
- `server/src/db.js` – SQLite connection and table bootstrap
- `server/src/routes` – Route modules (e.g., `songs`)
- `server/src/services` – DB access logic
- `server/src/public` – Static assets (test-only uploader)
- `server/db` – SQLite database file and uploaded files

## API

- `GET /healthz` – Healthcheck
- `GET /api/songs` – List songs. Query by `?artist=` or `?title=`
- `GET /api/songs/:id` – Download song file
- `POST /api/songs` – Multipart upload fields: `title`, `artist`, `file`

## Dev

From `server/`:

- Start dev server (with reload): `npm run dev`
- Lint: `npm run lint`
- Format: `npm run format`
- Test: `npm test`

Create a `.env` in `server/` with `PORT=3000` (default) and optionally `DB_PATH`.

Open `http://localhost:3000/add-song.html` to use the test upload page (not for production).
