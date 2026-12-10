# Deploy the full-stack studio

GitHub Pages at https://marvelus-tech.github.io/nr8tr/ is the marketing and browser preview site. It cannot run auth, jobs, or Stripe. The full product is a Node server with Postgres.

This repo cannot merge hosting secrets. You set them in Cursor Hosting and in GitHub Actions.

## Cursor Hosting

1. Publish this app with Cursor Hosting. `cursor-app.json` already requests Postgres.
2. Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin of that host. Use the same value at build time and at runtime so canonicals, the sitemap, Stripe return URLs, and the `Secure` session cookie stay on one origin.
3. Copy the rest of the keys from `.env.example`. Required for a public studio:
   - `DATABASE_URL` (injected when Postgres is attached)
   - `JOB_TICK_SECRET` plus a cron or long-running process that `POST`s `/api/internal/tick` with `Authorization: Bearer $JOB_TICK_SECRET`
   - `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` (price ids optional; checkout can send inline `price_data`)
   - Provider keys if you want live stills and clips. Without them, local ffmpeg stills still spend credits.
4. Do **not** set `NARRATOR_ALLOW_DEMO_BILLING` on public production.
5. Optional: `RESEND_API_KEY`, `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`, `COMPOSIO_API_KEY`.

More environment detail: [setup.md](setup.md).

## Point Pages at the studio

1. After the studio origin is live, add a GitHub Actions repository secret:
   - Name: `NEXT_PUBLIC_APP_ORIGIN`
   - Value: `https://<your-studio-host>` with no trailing slash
2. Optional alias: `NEXT_PUBLIC_STUDIO_URL` with the same value. The client reads `NEXT_PUBLIC_APP_ORIGIN` first, then this alias.
3. Redeploy Pages (push to `main` or run **Deploy GitHub Pages**). Signup, login, billing, and "Open full studio" then leave github.io for that origin.
4. Bookmark the studio URL for day-to-day use. Preview credits on Pages live in `localStorage` on this device only. Server credits are separate.

Until those secrets exist, Pages stays preview-only: no `/api` calls, no checkout, and a banner that says so.
