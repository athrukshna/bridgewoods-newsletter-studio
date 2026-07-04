# Bridgewoods Newsletter Studio — Deploy to Vercel

A teacher tool for Bridgewoods International School that builds **weekly / monthly / special-edition**
newsletters and exports them to **PDF**. Text fields have a **"Polish for parents"** button powered by
Claude. No login or approval — anyone on the team can create a newsletter any time.

This folder is **ready to deploy to Vercel**. Two moving parts:

- `public/` — the app itself (static HTML/CSS/JS). Opens instantly, no build step.
- `api/polish.js` — a tiny serverless function that talks to Claude using a **secret** API key that
  lives only on the server (never in the browser).

---

## What you need
1. A free **Vercel** account — https://vercel.com
2. An **Anthropic API key** — https://console.anthropic.com (add billing; polish calls are small/cheap)
3. **Node 18+** installed if you want to test locally.

---

## Fastest path — deploy with the Vercel CLI

```bash
# from inside this folder
npm i -g vercel          # install the Vercel CLI (one time)
vercel login             # sign in
vercel                   # first deploy — accept the defaults; it links a project
```

Then add your API key and ship to production:

```bash
vercel env add ANTHROPIC_API_KEY
# paste your sk-ant-... key when prompted; choose "Production" (and Preview/Development if you like)

vercel --prod            # deploy to your live URL
```

Your app is now live at `https://<your-project>.vercel.app`. The "Polish for parents" button works.

---

## Recommended — GitHub repo + Vercel auto-deploy

Storing it in GitHub and connecting Vercel is the best long-term setup: every `git push` triggers
an automatic redeploy, and you get version history + easy rollback.

**1. Create the repo and push:**
```bash
# from inside this folder
git init
git add .
git commit -m "Bridgewoods Newsletter Studio"
git branch -M main
# create an empty repo on github.com first (no README), then:
git remote add origin https://github.com/<you>/bridgewoods-newsletter.git
git push -u origin main
```
(`.gitignore` already keeps your API key and local env out of the repo.)

**2. Connect Vercel to the repo:**
- Go to https://vercel.com → **Add New… → Project → Import Git Repository**
- Pick your repo. Framework preset: **Other**. Root directory: leave as is. Click **Deploy**.

**3. Add the API key in the dashboard:**
- Project → **Settings → Environment Variables** → add `ANTHROPIC_API_KEY` = your `sk-ant-…` key
  (scope: Production + Preview) → then **Redeploy** once so it picks up the key.

From then on: edit code → `git push` → Vercel redeploys automatically. Done.

---

## Test locally first (optional)

```bash
cp .env.example .env.local     # then edit .env.local and paste your real key
vercel dev                     # runs the app + the /api/polish function at http://localhost:3000
```

---

## Custom domain (optional)
In the Vercel dashboard → your project → **Settings → Domains**, add e.g. `newsletters.bridgewoods.edu`
and follow the DNS instructions.

---

## How the AI polish works
- In the browser, `builder/ui.jsx` calls `POST /api/polish` with the prompt text.
- `api/polish.js` reads `ANTHROPIC_API_KEY` from the server environment, calls Claude, returns the text.
- If the API is ever unreachable, the app automatically falls back to a built-in tidy rewrite, so the
  tool never breaks — polish just won't be as smart.
- The key is **only** on the server. It is never sent to, or visible in, the browser.

## Notes
- The app transpiles its React/JSX in the browser (via Babel) — that's why there's **no build step**.
  It's simple and fine for internal school use. If you later want faster loads, Claude Code can
  precompile it (see `CLAUDE.md`).
- PDF export uses the browser's **Print → Save as PDF**. Photos and captions are embedded in the
  document, so they appear in the PDF. Keep "Background graphics" ticked in the print dialog to keep
  the maroon/gold colours.
- Drafts auto-save in the browser (localStorage) on the device that created them.

## Files
```
deploy_vercel/
├── public/
│   ├── index.html            # the app entry
│   └── builder/
│       ├── app.css           # all styling (brand tokens: maroon #6f0120, gold #d1b283)
│       ├── ui.jsx            # primitives + AI helper (calls /api/polish)
│       ├── steps.jsx         # weekly/monthly steps
│       ├── steps-special.jsx # start screen (type picker) + special-edition steps
│       ├── preview.jsx       # newsletter renderers + PDF print layer
│       ├── app.jsx           # app shell, routing, persistence
│       └── bis-logo.png      # school crest
├── api/
│   └── polish.js             # serverless Claude proxy
├── vercel.json
├── package.json
├── .env.example
├── .gitignore
├── README.md                 # this file
└── CLAUDE.md                 # instructions for Claude Code in your terminal
```
