# dashboard

Landing page for the Iori personal dashboard. Part of the Iori ecosystem running
on a Raspberry Pi 4, accessible via Tailscale.

A single page showing all available personal apps as cards. Tap a card to open
that app. That's it.

**Status:** In development

---

## What it is

A SvelteKit static site served at the root `/` by Nginx on the Pi. No backend,
no API, no database. Just a grid of app cards rendered from a config file.

Adding a new app to the dashboard means adding one object to `apps.config.ts`
and redeploying. Nothing else changes.

---

## Structure

```
dashboard/
├── src/
│   ├── routes/
│   │   └── +page.svelte        ← the entire app, one page
│   ├── lib/
│   │   └── apps.config.ts      ← registry of all apps
│   └── app.css                 ← Tailwind base
├── svelte.config.js
├── tailwind.config.ts
├── package.json
├── CLAUDE.md
└── README.md
```

---

## Stack

- SvelteKit + TypeScript + Tailwind
- `@sveltejs/adapter-static` — builds to plain HTML/CSS/JS
- No backend, no Node.js in production

---

## Running locally

```bash
npm install
npm run dev
# http://localhost:5173
```

## Building

```bash
npm run build
# output in /build
```

## Deploying to Pi

```bash
npm run build
rsync -avz build/ pi@iori:/var/www/dashboard/
```

---

## Adding a new app

Open `src/lib/apps.config.ts` and add an entry:

```ts
{
  id: "my-new-app",
  name: "My App",
  description: "What it does",
  icon: "🔧",
  path: "/my-new-app",
  status: "active",
}
```

Then redeploy. The card appears automatically.