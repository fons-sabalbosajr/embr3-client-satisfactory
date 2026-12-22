# Changelog

Versions follow [semantic versioning](https://semver.org): `MAJOR.MINOR.PATCH`.
Each release is a git tag (`v1.0.0`). The web app's version comes from
`front-end/package.json` and appears at the bottom of the admin sidebar. Bump
it together with `server/package.json`.

## Unreleased

### Added
- Christmas decorations, shown automatically from Dec 1 to Jan 6 (Asia/Manila), in the same design as EMBR3 ESWMP: snow in the admin sidebar, a Santa hat on the EMB logo, a garland under the ARTA ribbon, and parols (star, capiz and Pampanga-style) in the header. The staff sign-in, reset-password and verify-email pages (AuthLayout) get snow (soft blue in light mode, white in dark), parols hanging below the agency header, a Santa hat on the card icon and a garland on the card.
- Developer Settings → Maintenance → **Christmas decorations** switch (`AppSettings.system.holidayDecorEnabled`, default on; `PUT /api/system/holiday-decor`, developers only, written to the audit log). `GET /api/system/status` now also returns `holidayDecor`.
- Dependency `react-snowfall` pinned at exactly `2.4.0`, lazy-loaded so it is only downloaded in season.

### Security
- Server moves from Mongoose 8.24 to 9.13.6, which brings MongoDB driver 7.9.1. Driver 6.20.0, which Mongoose 8 pins, can follow `mongodb+srv://` SRV records outside the expected domain (GHSA-qmhq-mh7j-xr7c, critical) and is also hit by GHSA-77w5-j825-v4qm and GHSA-c5cf-gf4q-92vj. Mongoose 9 no longer passes `next` to pre hooks, so the Announcement, Question and ServiceCategory save hooks return instead of calling it, and `scripts/seedAnnouncements.js` and `scripts/elevateUser.js` stop passing `useNewUrlParser`/`useUnifiedTopology`, which the new driver rejects. Needs Node 20.19 or later.

## v1.0.0 — 2026-11-17

First versioned release.

### Client survey
- Landing page: back-to-top button, the QR scan line removed, and the link now points to the deployed client URL.
- More breathing room on the client home page.
- Survey flow fixes from UAT. The Service Availed list was cleaned up; services can be separated with `|` in the `.env`.

### VERA Assistant
- Redesigned chat window, launcher and Settings page.
- Default model is now `gemini-3.5-flash`, with automatic fallback to `gemini-3.5-flash-lite` when the main model is busy or stalls.

### Admin
- New admin shell (sidebar, header, theme) in the client/login palette. Light/dark and colour presets are still configurable per user (My Account → Appearance).
- Admin sign-in page fixed in light and dark themes.
- The menu is split into Workspace, Account and Developer sections. Developer pages (Data Configuration, VERA Assistant, Backup Data, App Logs, Developer Settings) are restricted to the Developer position, and the server enforces it.
- Version number shown at the bottom of the sidebar.
- Developer accounts are not auto-logged-out when idle.

### Developer Settings
- Rebuilt as tabs: Accounts, Maintenance, System & Config.
- Manage Access fixed: it no longer drops announcement rights; delete works; unknown roles are rejected; the last Developer can't be deleted.
- Maintenance mode is now server-side. Everyone except Developers is blocked, and Developers can still sign in.
- System & Config shows server, database (storage against the Atlas quota) and email health, plus tools.

### Security
- The list of all survey responses now requires sign-in.

### Deploy notes
- Deploy the server and front end together.
- New optional server variables: `GEMINI_MODEL`, `GEMINI_FALLBACK_MODEL` (see `deploy/.env.production.example`).
- Deployed to production on 2026-11-17. During the deploy:
  - Earlier VPS-local edits had to be stashed: file-mode changes, plus an `npm audit fix` downgrade of `exceljs`.
  - Root-owned files had to be handed back to `embapp`.
  - The fixes are now in [docs/VPS_QUICK_DEPLOY.md](docs/VPS_QUICK_DEPLOY.md#when-a-deploy-fails).
