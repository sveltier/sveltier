<p align="center">
  <a href="https://sveltier.com">
    <img src="./apps/docs/static/social-card.png" alt="Sveltier: the UI framework for AI coding agents, on Svelte 5" width="100%">
  </a>
</p>

<h1 align="center">Sveltier</h1>

<p align="center">
  <strong>The UI framework for AI coding agents, on Svelte 5.</strong><br>
  60+ accessible, typed components for SvelteKit and Vite, docs generated from the types, and
  errors that say how to fix them.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@sveltier/ui"><img src="https://img.shields.io/npm/v/@sveltier/ui?label=npm&color=cb3837" alt="npm version"></a>
  <a href="https://github.com/sveltier/sveltier/actions/workflows/ci.yml"><img src="https://github.com/sveltier/sveltier/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <img src="https://img.shields.io/badge/Svelte-5-ff3e00?logo=svelte&logoColor=white" alt="Svelte 5">
  <img src="https://img.shields.io/badge/TypeScript-typed-3178c6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/dependencies-0-2ea44f" alt="Zero runtime dependencies">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/sveltier/sveltier?color=blue" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://sveltier.com">Docs</a> ·
  <a href="https://sveltier.com/getting-started/quick-start">Quick start</a> ·
  <a href="https://sveltier.com/components/button">Components</a> ·
  <a href="https://sveltier.com/tools/playground">Playground</a> ·
  <a href="https://sveltier.com/tools/theme-builder">Theme builder</a> ·
  <a href="https://sveltier.com/llms.txt">llms.txt</a> ·
  <a href="https://github.com/sveltier/sveltier/discussions">Discussions</a>
</p>

---

## Why Sveltier

An agent can write a Svelte interface with or without a UI framework. What changes is what it
leaves you to review and maintain. Across 20 tasks given to the same agent with the same prompt,
the one using Sveltier wrote **1,110 lines instead of 2,514**, a median of **10 lines of CSS per task
instead of 47.5**, and **no colour literals** (against 20 of 20). **Every app followed the system into
dark mode**; none of the ones written with plain Svelte and CSS did. It is not faster for the agent,
which reads the docs first. [How it was measured](https://sveltier.com/getting-started/why-sveltier).

Coding agents do not remember your UI library, cannot see the screen, and learn by running the
code and fixing what breaks. Sveltier is built around those three facts, and the same choices make
it easier for every developer.

- **The right docs, for the version installed.** `llms.txt`, `llms-full.txt`, one Markdown page per
  component and `components.json` ship inside the package, generated from the TypeScript types.
  An agent reads the API it has, not a guess from its training data.
- **Right the first time.** `variant`, `size`, `density`, `color` and `rounded` mean the same thing on
  every component, as literal types: a value that does not exist is a type error that lists the
  ones that do. Every public type and function has an `@example`.
- **Self-correcting.** Every library error has a stable code, says what happened and what to do, and
  links to its entry in the docs. Development builds also warn about the mistakes types cannot
  catch, such as a value from an API that got past them:

  ```text
  [sveltier SV2002] <Button> got variant="primary". Valid values: 'elevated' | 'flat' | 'tonal' |
  'outlined' | 'text' | 'plain'. To colour it, use color="primary". https://sveltier.com/errors#SV2002
  ```

- **Accessible without being asked.** Roles, focus and keyboard follow the WAI-ARIA Authoring
  Practices, tested in Chromium, Firefox and WebKit. Every built-in theme passes WCAG AA contrast
  in light and dark.

## Quick start

```sh
npm install @sveltier/ui
```

Wrap the app once in `UIProvider` with a theme pack (in SvelteKit, the root layout; with Vite
alone, `App.svelte`):

```svelte
<!-- src/routes/+layout.svelte -->
<script>
	import { UIProvider } from '@sveltier/ui';
	import { monolith } from '@sveltier/ui/themes/monolith';
	let { children } = $props();
</script>

<UIProvider themes={monolith}>
	{@render children()}
</UIProvider>
```

Then use the components anywhere inside it:

```svelte
<script>
	import { Button, TextField } from '@sveltier/ui';
	let email = $state('');
</script>

<TextField label="Email" type="email" required bind:value={email} />
<Button variant="tonal">Save</Button>
```

Requires Svelte 5.40 or later. See the [installation guide](https://sveltier.com/getting-started/installation)
for SvelteKit, Vite, fonts and server-side rendering.

Or start from a working app: the [starter](./examples/starter) has the app frame, a table, a form
in a dialog, toasts and an `AGENTS.md`.
[Open it in StackBlitz](https://stackblitz.com/github/sveltier/sveltier/tree/main/examples/starter?file=src/routes/%2Bpage.svelte)
to try it in the browser, or copy it with `npx degit sveltier/sveltier/examples/starter my-app`.

## For AI coding agents

```sh
npx sveltier init
```

Points the app's `AGENTS.md` (and `CLAUDE.md`, if there is one) at the docs of the installed
version, installs the Sveltier skill where the app has a `.claude` folder, and sets up `UIProvider`
in the root layout when it is missing. Agents then read:

| File                                         | What it holds                                          |
| -------------------------------------------- | ------------------------------------------------------ |
| `node_modules/@sveltier/ui/llms.txt`         | Setup, conventions and an index of the components      |
| `node_modules/@sveltier/ui/docs/…/<page>.md` | One page per component, with an example and every prop |
| `node_modules/@sveltier/ui/components.json`  | The same props as JSON                                 |

On the web: [llms.txt](https://sveltier.com/llms.txt), [llms-full.txt](https://sveltier.com/llms-full.txt)
and the [error codes](https://sveltier.com/errors).

An agent cannot see the pages it builds, so it checks them:

```sh
npx sveltier check --url http://localhost:5173
```

It reports colours typed by hand, spacing off the scale and Svelte 4 syntax in `src/`, then opens
each page of the running app in light and dark at a phone and a desktop width, in the app's own
Playwright: accessibility (axe), parts that stay light in dark mode, sideways scrolling on a phone,
focus without a visible ring and console errors. Each finding says what to do, and a screenshot
of each view lands in `.sveltier/check/`. Without Playwright it checks the source only.

## What is inside

| Group          | Components                                                                                                                                                                                                |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Layout**     | AppLayout, AppBar, NavigationDrawer, Main, AppFooter, BottomNavigation, Container, Row, Col                                                                                                               |
| **Components** | Accordion, Alert, Avatar, Badge, Breadcrumbs, Button, ButtonGroup, Card, Chip, Divider, Icon, List, Pagination, Progress, SegmentedControl, Skeleton, Stepper, Table, Tabs, Timeline, Tree                |
| **Forms**      | Form, Field, TextField, Textarea, FileField, NumberField, NativeSelect, Select, Combobox, Checkbox, Switch, RadioGroup, Slider, OtpInput, Calendar, DatePicker, DateRangePicker, TimeField, DateTimeField |
| **Overlays**   | Dialog, Sheet, Popover, Menu, ContextMenu, CommandPalette, Tooltip, toasts (`useToast`)                                                                                                                   |
| **Finance**    | Amount, Delta, Odometer, PriceInput, AmountInput, Ledger, Receipt, PinPad, SecureMask, Guilloche                                                                                                          |
| **Primitives** | Focus trap, roving focus, dismissable layers, portal, anchored positioning, typeahead, motion, virtual lists                                                                                              |

Forms validate with the HTML constraints first, then your own rules. Overlays open in the
browser's top layer. Tables sort, pin a column, and show their rows as blocks on a phone.

## Theming

Five built-in theme packs, each in light and dark: **Monolith** (the default), **Heritage**,
**Aurora**, **Maison** and **Milano**. Themes switch with no flash on first paint, server-rendered
included. Build your own with `defineTheme` or the [theme builder](https://sveltier.com/tools/theme-builder).

Colours are `oklch()` custom properties (`--sv-*`), and all CSS lives in cascade layers
(`sv.tokens`, `sv.base`, `sv.components`, `sv.utilities`), so your own styles win without
`!important`.

## Fast by default

- **Zero runtime dependencies.**
- A gzip **size budget on every entry**, checked in CI: import one component and you ship it and what it uses, nothing else.
- **SSR-first**: layouts render on the server as they stay, with nothing measured on the client.
- **Svelte 5 only**: runes, snippets, callback props, `$bindable` and attachments, no legacy syntax.

## Versioning

Sveltier follows semantic versioning. A minor or patch update never breaks code that uses the
public API: the exports and props, the `--sv-*` custom properties and the error codes, all listed
in [`api.md`](./packages/sveltier/api.md). A renamed prop keeps working, with a warning in
development, until the next major version. Upgrade notes are in the
[changelog](./packages/sveltier/CHANGELOG.md); the details are on
[Versioning](https://sveltier.com/getting-started/versioning).

## Contributing

Tried it? [Tell us what worked and what got in your way](https://github.com/sveltier/sveltier/discussions/71), or
[show what you built](https://github.com/sveltier/sveltier/discussions/72). Issues and pull requests
are welcome too: [CONTRIBUTING.md](./CONTRIBUTING.md) covers the setup, the checks and the
conventions a change follows.

## License

[MIT](./LICENSE)
