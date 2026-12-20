---
'@sveltier/ui': minor
---

New `npx sveltier check`: an agent cannot see the pages it builds, so the command looks for it. In `src/` it reports colours typed by hand, spacing off the scale, Svelte 4 syntax, a root layout without `UIProvider`, and markup a component already makes. With `--url` it opens each page of the running app in the app's own Playwright, in light and dark at 375 and 1280 px, and reports axe violations (when the app has `axe-core`), parts that stay light in dark mode, sideways scrolling on a phone, focus without a visible ring, console errors and Sveltier warnings, with a screenshot of each view in `.sveltier/check/`. It exits with 1 on errors; `--json` gives the findings to tools. The package keeps zero dependencies. The `AGENTS.md` section and the skill tell agents to run it after each page.
