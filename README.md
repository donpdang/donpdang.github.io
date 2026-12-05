# donpdang.github.io

dondang's personal site: an intro, an About page, posts, and an RSS feed. No cookies, no ads, no tracking; the only count is GoatCounter's anonymous visit count.

- Posts are Markdown files in `src/posts/` (`title`, `date`, `summary` at the top).
- The intro, the About text and the GoatCounter code live in `src/_data/site.js` and `src/about.md`.
- `npm run build` builds `_site/`. `SAMPLE=1 npm run build` adds sample posts, for testing the layout only.
- `npm run check:privacy-text` fails if a page shows something like a phone number or a street address.
- Every merge to `main` publishes to GitHub Pages (`.github/workflows/pages.yml`). To take the site offline, turn off Pages in Settings → Pages.
