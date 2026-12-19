# Sveltier wallet

A phone-first wallet on [Sveltier](https://sveltier.com), ready for you and your coding agent: a
balance that hides at a tap, activity grouped by day, a send-money flow (recipient → amount →
review → PIN → receipt), a card with a masked number, a freeze switch and a spending limit, and
settings with light and dark mode. On a phone the pages sit along the bottom; on a wide screen they
move into the top bar.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/sveltier/sveltier/tree/main/examples/wallet?file=src/routes/send/%2Bpage.svelte)

## Start locally

```sh
npx degit sveltier/sveltier/examples/wallet my-wallet
cd my-wallet
npm install
npm run dev
```

The demo's PIN is `246810`.

## With a coding agent

`AGENTS.md` already points agents at the docs inside `node_modules/@sveltier/ui`, for the version
installed. After an upgrade, run `npx sveltier init` to refresh it; in an app with a `.claude`
folder it also installs the Sveltier skill.

Things to ask your agent, to see how far it gets on its own:

- "Let me request money from a contact, with an amount and a note, and show the request in the
  activity."
- "Add a search over the activity, and a filter by category."
- "Let me add a new contact from the Send page."
- "Lock the app after a minute away, and unlock it with the PIN pad."

A wrong prop value shows in the console as a `[sveltier SVxxxx]` warning that says how to fix it,
and the agent can act on it.

## What is where

| File                               | What it holds                                                |
| ---------------------------------- | ------------------------------------------------------------ |
| `src/routes/+layout.svelte`        | `UIProvider`, the Aurora theme pack, the bar and bottom nav  |
| `src/routes/+page.svelte`          | Home: the balance and the activity by day                    |
| `src/routes/send/+page.svelte`     | The send flow: Stepper, AmountInput, PinPad and Receipt      |
| `src/routes/cards/+page.svelte`    | The card: SecureMask, Guilloche, switches and a limit slider |
| `src/routes/settings/+page.svelte` | Appearance, privacy and notification settings                |
| `src/lib/wallet.svelte.ts`         | The wallet's state and sample data, to replace with your own |
| `e2e/wallet.spec.ts`               | Playwright checks of the flows, with axe, run by `npm test`  |

Docs: [sveltier.com](https://sveltier.com) · Feedback:
[GitHub Discussions](https://github.com/sveltier/sveltier/discussions/71)
