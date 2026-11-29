# Project story

**The world:** Old Computer. A 1993 workstation called LOSTSECTOR OS, mounted at `VOL: WEB:`.

**The lost destination:** `PAGE.SYS`. It looks like a missing system file, but it is really the list of every link you meant to save and never did: the recipe, the article, the song, the tab left open for a reason. The drive kept it safe the way old machines do, badly but lovingly.

**Why it is helpful as well as strange:** the first thing a lost visitor sees is a plain-language explanation, the address they asked for, a "Did you mean…" suggestion, and Home and Back buttons. The game is below that and never blocks the way out.

**How it was built:** one self-contained `404.html` (inlined CSS and JS) plus a tiny `index.html`. Each missing URL is hashed into a seed that lays out the broken disk, so `/ghost` and `/deep/lost/page` have different puzzles. The true 404 status comes from the static host's `404.html` convention, verified with `curl -I` on single and nested paths.
