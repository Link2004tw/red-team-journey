# Site tasks

Future additions to the red-team-journey website (`site/`).

## Pending

- [ ] OG images for writeups (social sharing cards)
- [ ] Custom domain (replace `linktw626.github.io/red-team-journey/`)
- [ ] "Now" page auto-updating from TaskNotes / weekly routine
- [ ] Notes section (networking, web, AD, AWS — only after sanitizing for secrets)

## Done

- [x] Astro site scaffolded in `site/` with content collections
- [x] Writeups + tools collections mapping to existing repo folders
- [x] `status: draft | published` gating (drafts never render)
- [x] Pages: home, writeups index, writeup detail, tools, about, RSS
- [x] GitHub Actions workflow: secret scan → build → deploy to Pages
- [x] `scripts/scan-secrets.js` blocks deploy on flags, keys, tokens, passwords
- [x] GitHub Pages base path (`/red-team-journey/`) + `.nojekyll`
- [x] Build verified locally; all 5 routes generate

## Notes

Content stays in `red-team-journey/` (writeups/, tools/) — the site reads from `site/src/content/`. Keep `private/` out of tracked files; it's gitignored and excluded at build time.
# Trigger rebuild Tue Dec 29 06:36:57 PM EET 2026
