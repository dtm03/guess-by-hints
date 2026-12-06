# Guess by hints

React guessing games: pick **movie** or **book**, get hints until you guess the title.

## Deploy (recommended — one URL with chooser)

Use the unified app in [`app/`](app/):

| URL path | What                 |
| -------- | -------------------- |
| `/`      | Choose movie or book |
| `/movie` | Movie game           |
| `/book`  | Book game            |

### Run locally

```bash
cd app
npm install
cp .env.example .env
# REACT_APP_GEMINI_API_KEY=...  (direct Gemini calls in development)
npm start
```

Open [http://localhost:3000](http://localhost:3000) — start page, then pick a mode.

**Design without API:** [http://localhost:3000/movie?demo=1](http://localhost:3000/movie?demo=1) or `/book?demo=1` uses built-in sample rounds (no Gemini calls). Or set `REACT_APP_DEMO_MODE=true` in `app/.env`.

## Legacy standalone apps

[`movie/`](movie/) and [`book/`](book/) are the earlier split apps (each its own CRA + Vercel root). Kept for reference; **`app/` is what you should deploy** for one combined experience.
