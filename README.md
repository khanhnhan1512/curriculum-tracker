# DE & AI Engineer — Learning Tracker

A small, single-page tracker for the Data Engineer + AI Engineer curriculum.
Check off progress per module, record a score (pass ≥ 70), and keep a per-module
development log. Progress is saved in the browser (localStorage); use Export /
Import to move it between devices. No backend, no account, free to host.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # open the printed http://localhost:5173
```

Build for production:

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploy to Vercel

**Option A — from the dashboard (easiest):**
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → Import the repo.
3. Vercel auto-detects Vite (Framework Preset: Vite). Leave defaults:
   Build Command `npm run build`, Output Directory `dist`.
4. Deploy. You get a live URL in ~1 minute.

**Option B — from the CLI:**

```bash
npm i -g vercel
vercel             # first run links/creates the project
vercel --prod      # deploy to production
```

## Customizing the curriculum

All content lives in `src/curriculum.js`:
- `MODULES` — one object per module (code, title, desc, phase, track, type, days, optional).
- `PHASES` — the ordered learning phases (section headers).
- `PACING` / `isIncluded` — which optional modules are hidden in each pacing config.

Colors encode the track (teal = Data Engineer, amber = AI Engineer, purple = Ops).
Edit design tokens in `src/styles.css` under `:root`.

## Note on saved progress

Progress is stored under the localStorage key `de-aie-tracker-v1`, per browser and
per domain. Clearing browser data or switching devices loses it unless you Export
the JSON first and Import it on the other side.
