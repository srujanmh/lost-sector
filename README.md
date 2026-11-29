# LOST SECTOR — Hackathon 404, "The missing page files."

A 404 page set in the **Old Computer** world: a dying 1993 disk drive that is still searching for the page you wanted. Every missing URL gets its own randomly broken disk. Find the 4 hidden bookmark fragments to restore `PAGE.SYS`.

## Stack
Plain HTML, CSS and vanilla JS. No build step, no dependencies, no external assets or fonts. Everything is inlined in `404.html`, so it renders correctly on nested missing routes (`/deep/lost/page`) with no relative-path problems.

## Local setup
```bash
node server.js          # http://localhost:3000
curl -I localhost:3000/ghost            # HTTP/1.1 404
curl -I localhost:3000/deep/lost/page   # HTTP/1.1 404
curl -I localhost:3000/                 # HTTP/1.1 200
```

## How the true 404 works
The status code comes from the host, not from JavaScript, so it is a real HTTP 404 on the document.
- **Vercel / Netlify / Cloudflare Pages / GitHub Pages:** a root-level `404.html` is served automatically with status 404 for any path that has no matching file, top-level or nested. There is no SPA catch-all rewrite and no redirect to `/404`.
- **Local:** `server.js` mimics the same rule (existing file → 200, else `404.html` with 404).

Real pages: `/` and `/index.html` only.

## Features
- Plain-language explanation, visible **Home** and **Back** links; Back falls back to Home in a fresh tab.
- Guesses the intended URL (e.g. `/home` → `/`).
- Drive inspector game with warm/cold hints; layout seeded from the missing URL.
- EN / हिंदी / ಕನ್ನಡ.
- Guestbook for future lost visitors (stored only in the visitor's browser).
- Accessibility: checked at 360px, full keyboard play (arrow keys + Enter), `prefers-reduced-motion` removes flicker and blinking, high-contrast green/amber on near-black. No sound, so nothing plays unprompted.

## Disclosure and credits
See [DISCLOSURE.md](DISCLOSURE.md). Story: [STORY.md](STORY.md).

## Deployment
Deployed as a static site on Vercel from this repo (root 404.html gives the real 404 status).
