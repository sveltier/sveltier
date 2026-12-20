---
'@sveltier/ui': minor
---

`npx sveltier init` sets up `UIProvider` with the Monolith theme pack in the root layout when it has none: it wraps the layout's children, or writes `src/routes/+layout.svelte` in a SvelteKit app that has no root layout. A layout it cannot change safely is left as it is, with what to do, as before. The agent docs ask for the pages a task needs in one step, say `dist/` is not the API, and say figures and dates are written in `en-US` unless a provider sets the locale.
