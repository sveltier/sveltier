## Sveltier (`@sveltier/ui`)

This app uses Sveltier, a UI framework for Svelte 5.

**Setup, once per app, before any page:** the root layout (`src/routes/+layout.svelte`) wraps everything in `UIProvider` with a theme pack. Without it, components render without the theme's styles and toasts have nowhere to show. `npx sveltier init` sets it up with the Monolith pack. Check it is there before you build a page, and add it if it is missing:

```svelte
<script>
	import { UIProvider } from '@sveltier/ui';
	import { monolith } from '@sveltier/ui/themes/monolith';
	let { children } = $props();
</script>

<UIProvider themes={monolith}>
	{@render children()}
</UIProvider>
```

The docs of the installed version ship inside the package. Before writing UI code, pick the pages the task needs from the index in `llms.txt` and read them together, in one step. Everything public is in these files; `dist/` is build output, not the API:

- `node_modules/@sveltier/ui/llms.txt`: setup, conventions and an index of every component.
- `node_modules/@sveltier/ui/docs/<group>/<page>.md`: one page per component, with an example and every prop.
- `node_modules/@sveltier/ui/components.json`: the same props as JSON.
- `node_modules/@sveltier/ui/api.md`: the whole public API on one page: every export, every prop with its type and default, the `--sv-*` scale and the error codes.
- The types: every component exports `<Name>Props`, with an `@example`.
- `DESIGN.md`, beside this file, when the app uses a theme pack as it ships (`npx sveltier init` writes it): how the app looks, the pack's colours, type, space, corners and motion, and the `--sv-*` variable for each. Read it before styling a page. An app whose themes are its own (made with `defineTheme`) gets none from Sveltier: its look is in its theme code, which wins over any pack's description.

Rules, for code that does not say otherwise (where this app's own instructions or a comment in the code make an exception, keep it):

- Svelte 5 only: runes, snippets and callback props (`onclick`). Never write `export let`, `on:click`, `<slot>`, `createEventDispatcher` or `$:`.
- Use the shared props (`variant`, `size`, `density`, `color`, `rounded`) rather than restyling components. In your own CSS, use the theme's `--sv-*` variables, never fixed colours. Spacing is `--sv-space-N`, with N the size in px on a Fibonacci scale: 2, 3, 5, 8, 13, 21, 34, 55, 89, 144. There is no `--sv-space-4` or `--sv-space-16`.
- Figures go through `Amount` and `Delta`, dates are ISO strings (`'YYYY-MM-DD'`), and toasts come from `useToast()`.
- Numbers, money and dates are written in `en-US` unless a `LocaleProvider locale="de-DE"` (or `UIProvider`'s `locale`) says otherwise; never in the browser's language, so the server and the browser agree.
- A message that starts with `[sveltier SVxxxx]` says what went wrong and how to fix it. Do what it says.
- With Tailwind 4, or CSS layers of your own, declare the order in `src/app.html` (or `index.html`) before any stylesheet: `<style>@layer theme, base, sv, components, utilities;</style>`.

**After you build or change a page**, check it, since you cannot see it: start the app (`pnpm dev`) and run `npx sveltier check --url http://localhost:5173` (the address the dev server prints). It reports colours typed by hand, spacing off the scale, Svelte 4 syntax, and, on each page in light and dark at a phone and a desktop width, accessibility (axe), parts that stay light in dark mode, sideways scrolling on a phone, focus without a ring and console errors. Fix every error and run it again. It saves a screenshot of each view in `.sveltier/check/`: look at them if you can read images. Pages need the app's Playwright (`npx sv add playwright`); without it, it checks the source only. If you have a browser tool, also open the pages you changed, in dark mode and at a phone width, and try them with the keyboard.
