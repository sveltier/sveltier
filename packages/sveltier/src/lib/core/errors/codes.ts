/**
 * What an error code means: shown on the docs' errors page and in llms-full.txt. Code is marked
 * with backticks, as in Markdown.
 */
export interface ErrorEntry {
	/** `error` is thrown in every build; `warning` is logged in development only. */
	kind: 'error' | 'warning';
	/** The problem in a few words. */
	title: string;
	/** Why the library refuses. */
	cause: string;
	/** What to change. */
	fix: string;
}

/**
 * Every error Sveltier throws or warns with, by stable code. Thrown messages start with
 * `[sveltier SVxxxx]` and end with a link to the code's entry in the docs. A code keeps its
 * meaning forever; its words may improve. Codes group by area: 1xxx themes, 2xxx the core
 * engine, 3xxx primitives, 4xxx components, 5xxx forms.
 *
 * @example
 * import { ERROR_CODES } from '@sveltier/ui';
 * ERROR_CODES.SV1001.fix; // "Pass at least one theme pack: …"
 */
export const ERROR_CODES = {
	SV1001: {
		kind: 'error',
		title: 'The root ThemeProvider has no themes',
		cause:
			'The outermost `<ThemeProvider>`, which `<UIProvider>` renders, registers the themes an app can show. None were passed, so there is nothing to paint.',
		fix: "Pass at least one theme pack: `themes={monolith}` from `'@sveltier/ui/themes/monolith'`, or several at once: `themes={{ ...monolith, ...maison }}`."
	},
	SV1002: {
		kind: 'error',
		title: 'Unknown theme',
		cause:
			'A theme was chosen by a name that is not registered: through the `theme` prop, `useTheme().set()`, or the `light`, `dark` or `fallback` options of `themeCss()`.',
		fix: 'Use a registered name, such as `"monolith-light"`, or `"system"` to follow the operating system. To offer another theme, register it in the `themes` of the root provider.'
	},
	SV1003: {
		kind: 'error',
		title: 'Invalid colour or variable name',
		cause:
			'The colours and variables of a theme become CSS custom properties, so their names must be valid identifiers.',
		fix: 'Start the name with a letter and use only letters, digits, `-` and `_`, for example `brand` or `radius-card`.'
	},
	SV1004: {
		kind: 'error',
		title: 'Unsafe theme value',
		cause:
			'Theme values are written into a `<style>` element. A value containing `<`, `>`, `{`, `}` or `;` could end the rule or the element early.',
		fix: 'Use a plain CSS value, such as `oklch(0.62 0.19 255)` or `8px`.'
	},
	SV1005: {
		kind: 'error',
		title: 'Invalid theme name',
		cause: 'Theme names are written into the `data-sv-theme` attribute and its CSS selectors.',
		fix: 'Start the name with a letter and use only letters, digits, `-` and `_`. `"system"` is reserved for following the operating system.'
	},
	SV1006: {
		kind: 'error',
		title: 'Invalid nonce',
		cause:
			"The nonce is copied into the attributes of the theme's `<style>` and `<script>`, so it must be a plain base64 value.",
		fix: "Pass the nonce of your Content Security Policy as it is, for example SvelteKit's `%sveltekit.nonce%`."
	},
	SV1007: {
		kind: 'error',
		title: 'useTheme() outside a ThemeProvider',
		cause:
			'`useTheme()` reads the theme from the component tree, and there is no `<UIProvider>` or `<ThemeProvider>` above the component that called it.',
		fix: 'Wrap the app in `<UIProvider>` in the root layout, and call `useTheme()` while a component inside it initialises.'
	},
	SV1008: {
		kind: 'warning',
		title: 'Component rendered with no theme',
		cause:
			'The colours, type and spacing of every component come from the theme, which `<UIProvider>` puts on the page. A component with no provider above it, on a page with no theme stylesheet, renders unstyled, and toasts have nowhere to show. Nothing fails, so nothing else says so.',
		fix: "Wrap the app in `<UIProvider themes={monolith}>` once, in the root layout: `src/routes/+layout.svelte`, or `App.svelte` with Vite alone. Import `UIProvider` from `'@sveltier/ui'` and `monolith` from `'@sveltier/ui/themes/monolith'`."
	},
	SV2001: {
		kind: 'error',
		title: 'Display thresholds out of order',
		cause: 'Breakpoints are minimum widths, so each one must be wider than the one before it.',
		fix: 'Give widths that increase from `sm` to `xxl`, for example `{ sm: 600, md: 960, lg: 1280, xl: 1920, xxl: 2560 }`.'
	},
	SV2002: {
		kind: 'warning',
		title: 'Invalid prop value',
		cause:
			'A prop that takes one of a fixed set of values got another one, for example `variant="primary"` on a `Button`. Types catch this when the code is checked; the warning catches values that get past them, such as data from an API.',
		fix: 'Use one of the values the message lists. The type of the prop and the props table of the component list them too.'
	},
	SV3001: {
		kind: 'error',
		title: 'Portal target not found',
		cause:
			'A Portal moves its content into its target, and no element matched the target selector when the Portal mounted.',
		fix: 'Render the target before the Portal, correct the selector, or pass the element itself.'
	},
	SV3002: {
		kind: 'error',
		title: 'Invalid item size',
		cause:
			'`virtualList` places items by their sizes, so every size must be a positive number of pixels.',
		fix: 'Pass a positive number, or a function that returns one for every index. For items whose size is unknown, pass an estimate and measure them with `{@attach list.measure}`.'
	},
	SV3003: {
		kind: 'error',
		title: 'Measured item without an index',
		cause:
			'`list.measure` reads the index of each measured element from its `data-index` attribute.',
		fix: 'Add `data-index={item.index}` to every element that has `{@attach list.measure}`.'
	},
	SV4001: {
		kind: 'error',
		title: 'Closable chip that is also a button or a link',
		cause:
			'A closable chip contains a close button, and a button cannot be placed inside another button or a link.',
		fix: 'Keep the chip `closable` and put its action in a `Button` next to it, or remove `closable`.'
	},
	SV4002: {
		kind: 'warning',
		title: 'Tooltip on a control without an accessible name',
		cause:
			'A tooltip describes the control it is on; it does not name it. A control with no text, `aria-label` or `aria-labelledby`, such as an icon-only button, is announced without a name.',
		fix: 'Give the control `aria-label`, as every icon-only button needs, or visible text. The tooltip can then say more than the name.'
	},
	SV4003: {
		kind: 'error',
		title: 'useToast() outside a UIProvider',
		cause:
			'`useToast()` reads the toasts from the component tree, and there is no `<UIProvider>` or `<ToastProvider>` above the component that called it.',
		fix: 'Wrap the app in `<UIProvider>` in the root layout, or in `<ToastProvider>` when it uses `<ThemeProvider>` alone, and call `useToast()` while a component inside it initialises.'
	},
	SV4004: {
		kind: 'warning',
		title: 'Layout part not directly inside AppLayout',
		cause:
			'`AppLayout` places `AppBar`, `NavigationDrawer`, `Main`, `AppFooter` and `BottomNavigation` on its grid by area, which works only for its own children. A part inside another element takes no area: it lands in a cell of its own, and the content can sit under the bar or beside an empty drawer.',
		fix: 'Write `AppBar`, `NavigationDrawer`, `Main`, `AppFooter` and `BottomNavigation` straight inside `AppLayout`, with no element around them. Put padding and wrappers inside `Main`.'
	},
	SV4005: {
		kind: 'warning',
		title: 'Two entries of a list with the same key',
		cause:
			'A component tells the entries of a list prop apart by their keys, as a `Table` does its columns by `key` or `id`. Two entries with the same key are one to the component: a sort or an update meant for one reaches the other.',
		fix: 'Give every entry its own key. For two `Table` columns that show the same property, keep `key` on one and give the other an `id` with a `value` function.'
	},
	SV4006: {
		kind: 'warning',
		title: 'A row of a description list outside one',
		cause:
			'A `LedgerRow` is a term and its description (`<dt>` and `<dd>`), which mean something only inside a description list (`<dl>`). Outside one, screen readers do not pair the label with its value.',
		fix: 'Put `LedgerRow`s inside a `Ledger` or a `Receipt`, which render the `<dl>`.'
	},
	SV4007: {
		kind: 'warning',
		title: "Tooltip's description replaced on its control",
		cause:
			"A tooltip describes its control through the `aria-describedby` in the attributes its `trigger` snippet receives. An `aria-describedby` written after those attributes, such as one pointing at a `Badge`'s text, replaces the tooltip's id instead of adding to it, so screen readers no longer read the tooltip.",
		fix: "Join the ids, the tooltip's first: `aria-describedby={[attributes['aria-describedby'], 'inbox-label'].join(' ')}`."
	},
	SV4008: {
		kind: 'warning',
		title: 'A prop under its old name',
		cause:
			'A few props were renamed so that the same thing has the same name everywhere: the choices of a `Select` and a `Combobox` are `options`, as on `NativeSelect` and `RadioGroup`; an `Accordion` item has a `label`, as a tab does; a `Divider` takes `orientation`, as a `Stepper` does; and the rows of a `Table` whose detail shows are `expanded`, as the open nodes of a `Tree` are. A prop or a field under its old name is ignored.',
		fix: 'Use the new name the warning gives: `options` for `items` on `Select` and `Combobox`, `label` for `title` in `Accordion` items, `orientation="vertical"` for `vertical` on `Divider`, `bind:expanded` for `bind:open` on `Table`. The types name it too, on the old name.'
	},
	SV4009: {
		kind: 'warning',
		title: 'Menu radios that are not one choice of their group',
		cause:
			'Menu items with `radio` are one choice of several, and their group is the items between two headings or separators. A group that mixes radios with other items, or checks more than one radio, is not one choice: screen readers announce it as something other than what it shows.',
		fix: 'Put the radios under a heading of their own, or between separators, and check one of them, for example `checked: layout === value`. For settings that each turn on or off, leave out `radio` and keep `checked`.'
	},
	SV4010: {
		kind: 'warning',
		title: 'A table that pins more than one column',
		cause:
			"A column with `pinned` stays at the start of the table's box while the others scroll across under it. Two pinned columns would stay at the same edge, one over the other, so a table pins one.",
		fix: 'Pin the column that names the rows, usually the one with `rowHeader`, and leave `pinned` out of the others.'
	},
	SV4011: {
		kind: 'warning',
		title: 'A menu link that is checked, or a current item that is no link',
		cause:
			'A menu item with `href` is a link to another page. A link is not a setting that is on or off, nor one choice of a group, so `checked` and `radio` are left out on it. `current` marks the link to the page shown, so it is left out on an item without `href`.',
		fix: 'On links, replace `checked` and `radio` with `current: true` on the link to the page shown, such as `current: page.url.pathname === href`. For an item that is no link, use `checked` for a setting, or give it `href`.'
	},
	SV4012: {
		kind: 'warning',
		title: 'A bar that hides on scroll but is not sticky',
		cause:
			'`hideOnScroll` slides a bar that stays in the window out of the way while the page is read on. A bar without `sticky` scrolls away with the page by itself, so there is nothing to hide and nothing happens. An `AppFooter` is not sticky unless it says so.',
		fix: 'Add `sticky` beside `hideOnScroll`, as in `<AppFooter sticky hideOnScroll="md">`, or set both in the defaults: `defaults={{ AppFooter: { sticky: true, hideOnScroll: \'md\' } }}`.'
	},
	SV4013: {
		kind: 'warning',
		title: 'A table row that opens its detail and also goes somewhere',
		cause:
			"With `detail`, a press on a row opens its detail under it: the row's name is the button that does it. `rowHref` and `onrowclick` give the same press to a link or a callback, so a row cannot do both, and the detail wins.",
		fix: 'Keep `detail` and put the link or the action inside it, such as a `Button` with `href`, or leave out `detail` and show the item where `onrowclick` puts it.'
	},
	SV4014: {
		kind: 'warning',
		title: 'A table with a detail but no itemKey',
		cause:
			'`expanded` holds the `itemKey` values of the open rows, so a row stays open while the items are replaced by fresh copies, as live data is, and while the table sorts. Without `itemKey`, a row is known by its item, and the detail closes when a copy replaces it.',
		fix: 'Give the table the property that tells items apart, such as `itemKey="id"`, and keep that value in `expanded`.'
	},
	SV4015: {
		kind: 'warning',
		title: 'A Badge used as a label',
		cause:
			'A `Badge` is a count or a dot on its content, such as the unread messages on an inbox icon; it shows `content` or `dot`. Text in it with neither, such as a status ("Filled", "Open"), shows as plain text with no badge, and reads as nothing more.',
		fix: 'For a status or a tag, use `<Chip size="sm" variant="tonal" color="success">Filled</Chip>`. For a count, give the badge `content`, or `dot` for a mark without a number.'
	},
	SV5001: {
		kind: 'warning',
		title: 'Field, dialog or table without an accessible name',
		cause:
			'Assistive technology announces a form control, a dialog or a table by its name, and this one has no label, title, caption, `aria-label` or `aria-labelledby`.',
		fix: 'Give a field a `label`, a dialog a `title` and a table a `caption`, or name it with `aria-label`, or with `aria-labelledby` when its name is visible elsewhere.'
	},
	SV5002: {
		kind: 'warning',
		title: 'Date or time not in the form the components read',
		cause:
			'The date and time components take and give the strings the native inputs use, with no time zone: a date as `YYYY-MM-DD`, a time as `HH:mm`, both as `YYYY-MM-DDTHH:mm`. A `Date`, a timestamp such as `2026-10-26T09:30:00Z`, another order or a day that does not exist cannot be read: the calendar leaves it out and the field does not check against it.',
		fix: "Pass `'2026-10-26'`, `'09:30'` or `'2026-10-26T09:30'`, or `null` for none. From a `Date`, use its own local parts: `[d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')` for the day, and the hours and minutes the same way. Its `toISOString()` is in UTC, which can be another day and hour."
	}
} as const satisfies Record<`SV${number}`, ErrorEntry>;

/** A stable error code, such as `'SV1001'`. */
export type ErrorCode = keyof typeof ERROR_CODES;
