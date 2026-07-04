# CLAUDE.md — instructions for Claude Code

You are helping deploy **Bridgewoods Newsletter Studio** to Vercel. This folder is already
structured for it. Your job is to get it live with a working Claude-powered "Polish for parents"
feature, without ever exposing the API key to the browser.

## What this project is
- A static front-end in `public/` (HTML + in-browser-transpiled React/JSX). No build step required.
- One serverless function `api/polish.js` that proxies requests to the Anthropic API using the
  server-side secret `ANTHROPIC_API_KEY`.
- The browser calls `POST /api/polish` with `{ prompt }` and expects `{ text }` back
  (see `callAI` in `public/builder/ui.jsx`). If the call fails, the app falls back to a local
  rewrite, so it must never hard-crash.

## Do NOT
- Do not put the API key in any file under `public/` or in any committed file.
- Do not remove the local fallback in `ui.jsx`.
- Do not commit `.env`, `.env.local`, or `.vercel/` (already in `.gitignore`).

## Deployment steps (perform these)
1. Confirm the Vercel CLI is available: `vercel --version` (install with `npm i -g vercel` if not).
2. Ask the user for their Anthropic API key if they haven't set it, OR guide them to run:
   - `vercel login`
   - `vercel` (first deploy / link project — accept defaults)
   - `vercel env add ANTHROPIC_API_KEY` (paste key, scope: Production; also Preview/Development for testing)
   - `vercel --prod` (deploy live)
3. Verify: open the deployed URL, go through a newsletter, click **Polish for parents**, and confirm
   it returns AI-written text (not the fallback). If it returns the fallback, check the function logs
   in the Vercel dashboard — usually a missing/mis-scoped `ANTHROPIC_API_KEY`.

## Preferred: GitHub + Vercel Git integration
The user wants this in a GitHub repo connected to Vercel (auto-deploy on push). Do this:
1. `git init && git add . && git commit -m "Bridgewoods Newsletter Studio"` then `git branch -M main`.
2. Create a GitHub repo (use `gh repo create <name> --public --source=. --push` if the GitHub CLI is
   available; otherwise instruct the user to create an empty repo and add the remote, then push).
3. Confirm `.gitignore` is excluding `.env*`, `.vercel/`, `node_modules/` BEFORE the first commit —
   never let an API key get committed. If a key was ever committed, rotate it immediately.
4. Connect on vercel.com: Add New → Project → Import Git Repository → framework preset **Other** → Deploy.
5. In Vercel → Settings → Environment Variables, add `ANTHROPIC_API_KEY` (Production + Preview), then
   redeploy once so the function has the key.
6. Verify the live URL as in step 3 above. After this, `git push` auto-deploys.

Access: the app is intended to be **open to anyone with the link** — do NOT add password protection
unless the user changes their mind.

## Local testing
- `cp .env.example .env.local`, put the real key in `.env.local`, then `vercel dev`.
- Hit http://localhost:3000, test the polish button.

## Configuration knobs
- Model + token cap: top of `api/polish.js` (`MODEL`, `MAX_TOKENS`). Default model is
  `claude-sonnet-4-5`. Only change the model string to one you know exists.
- The prompts themselves are built in the browser in `public/builder/ui.jsx` (`PROMPTS`), so the
  server just forwards the final prompt. This is intentional and fine.

## Optional improvements (only if the user asks)
- **Precompile the JSX** for faster loads: set up a small esbuild/Vite build that compiles the
  `.jsx` files in `public/builder/` to plain JS, drop the in-browser Babel `<script>` tags from
  `public/index.html`, and point it at the compiled bundle. Keep the same DOM ids and file behavior.
- **Rate limiting / abuse protection** on `api/polish.js` (e.g. a simple per-IP cap) if the URL is
  public rather than on the school network.
- **Basic access protection** (Vercel password protection, or a shared passphrase gate) if only staff
  should reach it.
- **Archiving generated newsletters**: currently PDF is generated client-side via the browser print
  dialog and drafts live in localStorage. If the user wants a saved archive, add a storage backend
  (e.g. Vercel Blob / a database) and a "save" action — ask for their preference before building.

## Architecture quick map
- `public/index.html` — loads React + Babel from CDN, then the `builder/*.jsx` files in order:
  `ui.jsx → steps.jsx → steps-special.jsx → preview.jsx → app.jsx`.
- `public/builder/app.jsx` — `App()` renders a start screen (type picker) then a step wizard; the
  final "Preview & PDF" step calls `window.print()`. A hidden `.printlayer` holds the print/PDF copy.
- `public/builder/preview.jsx` — the newsletter itself (standard + special variants) and print CSS
  (`@media print` + `@page A4`). Photos are embedded as data URLs so they print.
- Brand tokens live at the top of `public/builder/app.css` and inside the `PREVIEW_CSS` string in
  `preview.jsx`: maroon `#6f0120`, gold `#d1b283`, plus jewel accents.
