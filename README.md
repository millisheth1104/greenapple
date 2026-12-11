# Greenapple

Landing + About pages with an admin panel. No dependencies, Node 18+.

    node server.js          # http://localhost:5173  (site)   /admin  (panel)

- **Admin is open (no login) while in staging.** Anyone who can reach the server can edit content and read
  enquiries. To turn the login back on: `ADMIN_REQUIRE_LOGIN=1 node server.js` (first run writes the
  generated password to `data/admin-credentials.txt`, or set `ADMIN_PASSWORD`).
- Content lives in `data/db.json` (created from `seed.js` on first run, git-ignored); uploads go to `uploads/`.
- Every admin edit keeps a backup in `data/backups/`; Undo is on the dashboard.
- `PORT` and `HOST` env vars change the listen address (default `127.0.0.1:5173`).
- Pages work without the server too (plain static hosting) and fall back to the built-in content.
