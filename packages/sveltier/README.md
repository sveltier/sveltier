<p align="center">
  <a href="https://sveltier.com">
    <img src="https://sveltier.com/social-card.png" alt="Sveltier: the UI framework for AI coding agents, on Svelte 5" width="100%">
  </a>
</p>

# Sveltier

The UI framework for AI coding agents, on Svelte 5: 60+ accessible, typed components for SvelteKit
and Vite, docs generated from the types, and errors that say how to fix them.

[Docs](https://sveltier.com) · [Quick start](https://sveltier.com/getting-started/quick-start) ·
[Playground](https://sveltier.com/tools/playground) · [llms.txt](https://sveltier.com/llms.txt) ·
[GitHub](https://github.com/sveltier/sveltier) ·
[Feedback](https://github.com/sveltier/sveltier/discussions/71)

With Sveltier, an agent leaves you less UI code to review and keep: across 20 tasks it wrote
1,110 lines instead of 2,514, a fifth of the CSS, no colour literals, and every app followed the
system into dark mode. [How it was measured](https://sveltier.com/getting-started/why-sveltier).

Coding agents do not remember your library, cannot see the screen, and learn by running and
fixing. Sveltier is designed around all three, and the same choices help every developer.

- **Finds the right information.** The docs for agents ship in this package and are generated
  from the TypeScript types: `llms.txt`, `llms-full.txt`, one Markdown page per component and
  `components.json`. An agent reads the API of the version it installed, not a guess from its
  training data. Every public type and function has an `@example`.
- **Gets it right the first time.** `variant`, `size`, `density`, `color` and `rounded` mean the
  same thing on every component, as literal types: a value that does not exist is a type error
  that lists the ones that do.
- **Fixes itself when wrong.** Every error has a stable code, says what happened and what to do,
  and links to its entry in the docs. Development builds also warn about mistakes that types
  cannot catch.
- **Accessible without being asked.** Roles, focus and keys follow the WAI-ARIA Authoring
  Practices, tested in Chromium, Firefox and WebKit.

> **Semantic versioning.** A minor or patch update never breaks code that uses the public API,
> listed in `api.md`. A renamed prop keeps working, with a warning, until the next major version.

## Install

```sh
npm install @sveltier/ui
```

Svelte 5.40 or later is required.

## Set up

Wrap the app in `UIProvider` with a theme pack, then use the components anywhere inside it.

```svelte
<!-- src/routes/+layout.svelte -->
<script>
	import { UIProvider } from '@sveltier/ui';
	import { monolith } from '@sveltier/ui/themes/monolith';
	let { children } = $props();
</script>

<!-- Monolith, light or dark following the OS -->
<UIProvider themes={monolith}>
	{@render children()}
</UIProvider>
```

```svelte
<script>
	import { Button, TextField } from '@sveltier/ui';
	let email = $state('');
</script>

<TextField label="Email" type="email" required bind:value={email} />
<Button variant="tonal">Save</Button>
```

Fonts are not bundled: each theme names its families and falls back to system fonts. See
[Fonts](https://sveltier.com/getting-started/fonts).

## For coding agents

```sh
npx sveltier init
```

This points the app's agents at the docs of the installed version. It writes a Sveltier section
into `AGENTS.md`, which later runs replace in place. If the app has a `CLAUDE.md`, it imports
`AGENTS.md` there too. If the app has a `.claude` folder, it installs the Sveltier skill. When the
app's root layout has no `UIProvider` yet, it sets one up with the Monolith theme pack.

In a workspace, run it in the app's folder: `pnpm --filter <app> exec sveltier init`. It finds the
repository root above the app and imports the section there as well. The skill goes in the
root's `.claude` (the app's only when the root has none), so agents find one copy. Every path is
written from where it is read.

The files the section points to:

- `node_modules/@sveltier/ui/llms.txt`: setup, conventions and an index of the components.
- `node_modules/@sveltier/ui/docs/<group>/<page>.md`: one page per component, with an example
  and every prop.
- `node_modules/@sveltier/ui/components.json`: the same props as JSON.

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

- **Layout:** AppLayout with AppBar, NavigationDrawer, Main, AppFooter and BottomNavigation, the
  frame of an app that the server renders as it stays, with bars that can hide on scroll; Container, Row and Col, a twelve-column grid; Splitter, the line that resizes a pane.
- **Components:** Accordion, Alert, Avatar, Badge, Breadcrumbs, Button, ButtonGroup, Card, Chip,
  Divider, Icon, List, Pagination, ProgressCircular, ProgressLinear, SegmentedControl, Skeleton,
  Stepper, Table, Tabs, Timeline, Tree.
- **Forms:** Form, Field, TextField, Textarea, FileField, NumberField, NativeSelect, Select, Combobox,
  Checkbox, Switch, RadioGroup, Slider, OtpInput, Calendar, DatePicker, DateRangePicker,
  TimeField and DateTimeField, validated by the HTML constraints first, then your rules.
- **Finance:** Amount and Delta for figures people read, Odometer for a headline figure that
  rolls, PriceInput stepped by its tick, AmountInput with buttons for shares of the maximum, Ledger
  and Receipt for figures against their labels, PinPad for a PIN on a keypad of its own,
  SecureMask for an account number shown in part, and Guilloche, the fine lines of a banknote, as
  decoration.
- **Overlays:** Dialog, Sheet, Popover, Menu, ContextMenu, CommandPalette and Tooltip in the
  browser's top layer, and toasts with an undo action from `useToast()`.
- **Primitives** for your own components: focus trap, roving focus, dismissable layers, portal,
  inert background and scroll lock, anchored positioning, keyboard maps and typeahead, motion,
  virtual lists.
- **Theme engine:** five built-in theme packs (Monolith, Heritage, Aurora, Maison and Milano),
  each in light and dark, with flash-free server rendering. Define your own with `defineTheme`.
- **Zero runtime dependencies,** and a gzip size budget on every entry.

## Docs

- [sveltier.com](https://sveltier.com)
- For agents: [llms.txt](https://sveltier.com/llms.txt) and
  [llms-full.txt](https://sveltier.com/llms-full.txt) (also inside this package)
- [Playground](https://sveltier.com/tools/playground) and
  [Theme builder](https://sveltier.com/tools/theme-builder)
- [Error codes](https://sveltier.com/errors)

## License

[MIT](./LICENSE)
