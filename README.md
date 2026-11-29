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
- The page reads the broken URL: its words become the lost bookmarks and appear in the closing message, and the URL also seeds the layout of the broken disk, so every missing address gets its own puzzle and its own story.
- Drive inspector game with warm/cold hints.
- A hidden secret for curious visitors (a side quest; no spoilers here).
- EN / हिंदी / ಕನ್ನಡ.
- Guestbook for future lost visitors (stored only in the visitor's browser).
- Accessibility: checked at 360px, full keyboard play (arrow keys + Enter), `prefers-reduced-motion` removes flicker and blinking, and no sound plays unprompted. An axe-core audit (WCAG 2.0/2.1 A and AA plus best-practice rules) reports 0 violations in both colour modes, and the key text/background pairs measure 4.5:1 or better. Not yet tested on real devices or with screen readers.

## Disclosure and credits
See [DISCLOSURE.md](DISCLOSURE.md). Story: [STORY.md](STORY.md).

## Deployment
Deployed as a static site on Vercel from this repo (root 404.html gives the real 404 status).
