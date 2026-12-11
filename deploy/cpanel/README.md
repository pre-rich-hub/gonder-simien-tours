# Yegara cPanel deployment (CloudLinux + LiteSpeed)

Production runs on Yegara cPanel since 2026-12-07.

| Piece | Where |
| --- | --- |
| Frontend (Next.js standalone) | `~/gondersimientours/frontend`, domain `www.gondersimientours.com` (root redirects to www) |
| Backend (Express/Prisma) | `~/gondersimientours/backend`, domain `api.gondersimientours.com` |
| Database | Neon Postgres (external; unchanged) |
| Uploads | `STORAGE_DRIVER=database` (bytes in Postgres) |

The browser only talks to `www`: Next rewrites `/api/*` to the backend, so the
admin session cookie stays first-party.

## Startup files

- `frontend-app.cjs` → uploaded as `~/gondersimientours/frontend/app.cjs`
- `backend-app.cjs` → uploaded as `~/gondersimientours/backend/app.cjs`

Both cap `UV_THREADPOOL_SIZE` / `TOKIO_WORKER_THREADS` at 2: the account's NPROC
limit (100) counts threads and the host reports 32 cores.

## Build (locally — the server is too small for `next build`)

Frontend, from a plain `npm ci` copy:

```bash
NEXT_OUTPUT=standalone \
NEXT_PUBLIC_SITE_URL=https://www.gondersimientours.com \
NEXT_PUBLIC_API_URL=https://www.gondersimientours.com \
API_BASE_URL=https://api.gondersimientours.com \
API_URL=https://api.gondersimientours.com \
npx next build
```

Then ship `.next/standalone/` with `.next/static` and `public/` copied into
`standalone/frontend/`, plus `app.cjs` at the top. A non-secret
`frontend/.env.production` and the secret `frontend/.env.production.local`
(`CATALOGUE_REVALIDATE_SECRET`, chmod 600) live on the server.

Backend: upload `dist/`, `prisma/`, `package*.json`, `app.cjs`; then in the
app virtualenv run `npm install --ignore-scripts && npx prisma generate` and
restart with `cloudlinux-selector restart --interpreter nodejs --app-root gondersimientours/backend`.
The production `.env` (chmod 600) is only on the server.

## Notes

- stdout goes to /dev/null under lsnode; backend logs at `warn`+ go to
  `~/gondersimientours/backend/stderr.log` (`LOG_TO_STDERR=true`).
- Avoid lazy `await import("<package>")` inside request handlers: under lsnode
  it returned a module without its exports (nodemailer), which silently
  dropped enquiry alerts.
- Check threads after deploys: `ps -u <cpanel-user> -L | wc -l` (limit 100).

## Automatic deploys (GitHub Actions)

`.github/workflows/deploy-cpanel.yml` builds both apps on GitHub and rsyncs them
over SSH on every push to `main` (or by hand from the Actions tab). It runs
only where the repo variable `CPANEL_DEPLOY=true` is set, and needs the SSH
secrets listed at the top of the workflow. Server `.env` files are never
touched. Database migrations are not run automatically.
