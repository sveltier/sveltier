# Sveltier checkout

A one-page checkout on [Sveltier](https://sveltier.com), ready for you and your coding agent: the
order with quantities, removal with Undo and a promo code; contact and address fields checked as
the customer goes (a postcode in the country's format); a delivery choice that changes the total; a
card checked before it is sent; and a receipt. On the Maison theme pack, in light and dark. The
summary comes first on a phone and stays beside the form on a wide screen.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/sveltier/sveltier/tree/main/examples/checkout?file=src/routes/%2Bpage.svelte)

## Start locally

```sh
npx degit sveltier/sveltier/examples/checkout my-checkout
cd my-checkout
npm install
npm run dev
```

Try the code `WELCOME10`, and a test card such as `4242 4242 4242 4242` with any future date. No
payment is made: in a real shop, the card fields come from your payment provider.

## With a coding agent

`AGENTS.md` already points agents at the docs inside `node_modules/@sveltier/ui`, for the version
installed. After an upgrade, run `npx sveltier init` to refresh it; in an app with a `.claude`
folder it also installs the Sveltier skill.

Things to ask your agent, to see how far it gets on its own:

- "Add a billing address that can differ from the delivery address."
- "Offer gift wrapping for €8, with a message for the card."
- "Pick the delivery date for Express from a date picker, working days only."
- "Send the form to a SvelteKit form action and show its errors on the fields."

A wrong prop value shows in the console as a `[sveltier SVxxxx]` warning that says how to fix it,
and the agent can act on it.

## What is where

| File                             | What it holds                                                  |
| -------------------------------- | -------------------------------------------------------------- |
| `src/routes/+layout.svelte`      | `UIProvider`, the Maison theme pack and the bar                |
| `src/routes/+page.svelte`        | The form: contact, address, delivery, payment, and the receipt |
| `src/routes/OrderSummary.svelte` | The order: quantities, removal with Undo, promo code, totals   |
| `src/lib/order.svelte.ts`        | The order's state, prices and delivery methods                 |
| `src/lib/checks.ts`              | The field checks: card number, expiry, security code, postcode |
| `e2e/checkout.spec.ts`           | Playwright checks of the flows, with axe, run by `npm test`    |

Docs: [sveltier.com](https://sveltier.com) · Feedback:
[GitHub Discussions](https://github.com/sveltier/sveltier/discussions/71)
