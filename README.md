# Cobblestones

*A game of wandering and wondering.*

A storytelling card game for 3–8 players, playable on any device.

---

## Project structure

```
cobblestones/
├── index.html          # HTML entry point
├── package.json        # Dependencies
├── vite.config.js      # Vite config
├── netlify.toml        # Netlify build settings
├── src/
│   ├── main.jsx        # React mount point
│   └── App.jsx         # The full game (edit this file)
└── README.md
```

---

## Local development

**Prerequisites:** Node.js 18 or higher. Download from https://nodejs.org if needed.

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start the local dev server
npm run dev
```

Then open http://localhost:5173 in your browser. Changes to `src/App.jsx` appear instantly.

---

## Deploy to Netlify

### Option A — Netlify dashboard (recommended)

1. Push this folder to a GitHub repository
2. Go to https://app.netlify.com and click **Add new site → Import an existing project**
3. Connect your GitHub account and select the repository
4. Netlify will auto-detect the settings from `netlify.toml` — no changes needed
5. Click **Deploy site**

Your site will be live at a `*.netlify.app` URL within about a minute.

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

---

## Add a custom domain

Once deployed on Netlify:

1. Go to **Site settings → Domain management → Add custom domain**
2. Enter your domain (e.g. `cobblestones.barometerxp.com`)
3. Follow Netlify's DNS instructions — typically adding a CNAME record pointing to your Netlify URL in your domain registrar's settings
4. Netlify provisions an SSL certificate automatically (usually within a few minutes)

If you want the game at a path on your existing site (e.g. `barometerxp.com/cobblestones`) rather than its own subdomain, the cleanest approach is to keep it on Netlify and embed it in your existing site via an iframe, or ask your web developer to proxy the path.

---

## Making changes

All game content lives in `src/App.jsx`:

- **Resource cards** — find `CARDS_BY_TYPE` near the top
- **Scenario categories and prompts** — find `SCENARIO_CATEGORIES`
- **Colors and palette** — find the `P` object and `CARD_TYPES` at the top of the file
- **Game rules and mechanics** — find the `PHASE` constants and the `GamePage` component

After any change, save the file. If running locally, the browser updates immediately. To push changes to Netlify, commit and push to GitHub — Netlify redeploys automatically.
