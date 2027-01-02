/**
 * Size budgets (gzip, Svelte runtime excluded). Each entry is bundled the way a consumer's
 * Vite build would bundle it, then measured by size-limit. `measure` picks what counts:
 * the JS, the CSS, or both (the default). Raise a budget only with a written justification.
 *
 * Global styles (design tokens and document defaults) load once per app, so they have their
 * own budget instead of counting against the core JS. The core imports no theme: theme data
 * counts against the pack budgets.
 */
const packs = ['monolith', 'heritage', 'aurora', 'maison', 'milano'];

/** @type {Array<{ name: string, code: string, limit: string, measure?: 'js' | 'css', external?: RegExp[] }>} */
export default [
	{
		name: 'global styles (tokens and base CSS)',
		code: "import '@sveltier/ui/styles/tokens.css';\nimport '@sveltier/ui/styles/base.css';",
		limit: '1.2 KB',
		measure: 'css'
	},
	{
		// 3.9 KB for theme, defaults, display and locale. UIProvider also brings the toasts' queue,
		// timers and live regions, so useToast() works anywhere below it with nothing to add; the
		// region that shows them, with its keyboard and motion, loads apart once the page is idle
		// and is measured in the Toast entry. The locale's messages live here, all of them, so an
		// app can translate any: they grow a little with each component that speaks.
		name: 'core JS (UIProvider: theme, defaults, display, locale, toasts)',
		code: "export { UIProvider, ThemeProvider, useTheme, DefaultsProvider, useDefaults, useDisplay, useLocale } from '@sveltier/ui';",
		limit: '5.7 KB',
		measure: 'js',
		external: [/\/core\/toast\/ToastOutlet/]
	},
	{
		name: 'sharedClasses (with the shared props CSS)',
		code: "export { sharedClasses } from '@sveltier/ui';",
		limit: '1 KB'
	},
	{
		// Includes the full tabbable query (radio groups, positive tabindex, closed details).
		name: 'focusTrap (with tabbable)',
		code: "export { focusTrap } from '@sveltier/ui';",
		limit: '1.2 KB'
	},
	{
		name: 'rovingFocus',
		code: "export { rovingFocus } from '@sveltier/ui';",
		limit: '1 KB'
	},
	{
		name: 'dismissable',
		code: "export { dismissable } from '@sveltier/ui';",
		limit: '0.75 KB'
	},
	{
		name: 'Portal',
		code: "export { Portal } from '@sveltier/ui';",
		limit: '0.85 KB'
	},
	{
		name: 'inertOthers and scrollLock',
		code: "export { inertOthers, scrollLock } from '@sveltier/ui';",
		limit: '0.6 KB'
	},
	{
		// About 0.5 KB of its own; the rest is the bundler's helper for dynamic imports, which an
		// app ships once for all its lazy imports. The fallback is measured below.
		name: 'anchored',
		code: "export { anchored } from '@sveltier/ui';",
		limit: '1.6 KB',
		external: [/fallback\.js$/]
	},
	{
		// Downloaded only by browsers without CSS anchor positioning.
		name: 'anchored fallback',
		code: "export { follow } from '@sveltier/ui/primitives/anchored/fallback.js';",
		limit: '1 KB'
	},
	{
		name: 'keymap and typeahead',
		code: "export { keymap, typeahead } from '@sveltier/ui';",
		limit: '0.8 KB'
	},
	{
		name: 'motion (theme timing, transitions, springs)',
		code: "export { motion, easing, cubicBezier, fade, rise, pop, spring, SPRINGS } from '@sveltier/ui';",
		limit: '1.1 KB'
	},
	{
		// Uniform and measured items, scroll adjustment, and jumps that wait for the viewport and
		// stay on target while the rows around them are measured. Hidden viewports, border-box
		// measurement and observation outside ResizeObserver's delivery add the last 0.3 KB.
		name: 'virtualList',
		code: "export { virtualList } from '@sveltier/ui';",
		limit: '1.8 KB'
	},
	{
		// Shared by every form control: when a message shows (after the click of a press that
		// took focus away, 0.15 KB), the HTML constraints with their messages, the native
		// validity kept in step, and joining the Form around it.
		name: 'form validation (shared by the form controls)',
		code: "export { createField } from '@sveltier/ui/core/form/field.svelte.js';\nexport { textConstraintMessage } from '@sveltier/ui/core/form/constraints.js';",
		limit: '1 KB'
	},
	{
		// A landmark, a list, links or text and the current page (0.65 KB of JS); the separators
		// and the wrapping are CSS (0.4 KB).
		name: 'Breadcrumbs',
		code: "export { Breadcrumbs } from '@sveltier/ui';",
		limit: '1.1 KB',
		external: [/\/core\//]
	},
	{
		// The component's own JS and CSS. The shared modules it uses (shared props, defaults,
		// locale) come with UIProvider or the first component and are measured above. About
		// 1.1 KB of JS (button and link, loading with its message, icon slots) and 0.95 KB of
		// CSS (five variants on one state layer, bevel, spinner): over the first 1.5 KB guess.
		name: 'Button',
		code: "export { Button } from '@sveltier/ui';",
		limit: '2.25 KB',
		external: [/\/core\//]
	},
	{
		// The platform's <details> does the opening, the one-at-a-time group and find in page; its
		// own code keeps the value in step, styles the sections, and renders a header snippet in
		// place of a label.
		name: 'Accordion',
		code: "export { Accordion } from '@sveltier/ui';",
		limit: '1.95 KB',
		external: [/\/core\//]
	},
	{
		// Its close button takes a press from the space around it.
		name: 'Alert',
		code: "export { Alert } from '@sveltier/ui';",
		limit: '2.8 KB',
		external: [/\/core\//]
	},
	{
		// The grid and its placement rules, filling the window (from each breakpoint up), the skip
		// link, the bar with its mark, its menu button (a Button, measured in its own entry) and its
		// links, which give way to the menu button at each breakpoint, and the footer, which the
		// toasts keep clear of. Hiding the bar and the footer on scroll (one shared scroll listener
		// and the rules that slide them away, and clip them at the end of the page) took it past
		// 3.25 KB.
		name: 'AppLayout, AppBar, Main and AppFooter',
		code: "export { AppLayout, AppBar, Main, AppFooter } from '@sveltier/ui';",
		limit: '3.9 KB',
		external: [/\/core\//, /\/components\/Button\//]
	},
	{
		// The phone's bar of destinations: its links with their icons, the current one, the
		// safe-area inset, and at each breakpoint the rules that show it, hand it the bar's links and
		// keep a sticky footer, toasts and scrolled-to content clear of it. Hiding it on scroll (the
		// shared scroll listener, its defaults, and the rules that give its room to the footer and
		// the toasts) took it past 1.85 KB. The marker's rounded, from a prop or the defaults, took
		// it past 2.4 KB.
		name: 'BottomNavigation',
		code: "export { BottomNavigation } from '@sveltier/ui';",
		limit: '2.5 KB',
		external: [/\/core\//]
	},
	{
		// The drawer beside the content, the rail, and the modal drawer on the modal shell that
		// Dialog and Sheet share (about 2.6 KB of it, the CSS included), which closes when a link
		// in it leaves the page; the primitives the shell stands on are measured apart.
		name: 'NavigationDrawer',
		code: "export { NavigationDrawer } from '@sveltier/ui';",
		limit: '4.45 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		name: 'Avatar',
		code: "export { Avatar } from '@sveltier/ui';",
		limit: '1.2 KB',
		external: [/\/core\//]
	},
	{
		// Count, cap, dot and the spoken label; includes the shared visually hidden rule.
		name: 'Badge',
		code: "export { Badge } from '@sveltier/ui';",
		limit: '2.15 KB',
		external: [/\/core\//]
	},
	{
		name: 'ButtonGroup',
		code: "export { ButtonGroup } from '@sveltier/ui';",
		limit: '1 KB',
		external: [/\/core\//]
	},
	{
		name: 'Card',
		code: "export { Card } from '@sveltier/ui';",
		limit: '1.5 KB',
		external: [/\/core\//]
	},
	{
		// Its own code with the label row it shares with Switch: the label, hint and error beside
		// the control. The validation it shares with the other form controls is measured apart.
		name: 'Checkbox',
		code: "export { Checkbox } from '@sveltier/ui';",
		limit: '2.85 KB',
		external: [/\/core\//]
	},
	{
		// A tag, a toggle, an action and a link in one, with its own state layer and a close button
		// that takes a press anywhere at its end.
		name: 'Chip',
		code: "export { Chip } from '@sveltier/ui';",
		limit: '3.15 KB',
		external: [/\/core\//]
	},
	{
		// Its own code, with the outlet that shows toasts inside it while it is open (0.15 KB) and
		// what it grows out of: the control that opened it, else what had focus. The primitives it
		// stands on (focus trap, layer stack, scroll lock, motion) are shared by every overlay and
		// measured in their own entries.
		name: 'Dialog',
		code: "export { Dialog } from '@sveltier/ui';",
		limit: '3.2 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// The hairline and its orientation, which takes the shared ORIENTATIONS list.
		name: 'Divider',
		code: "export { Divider } from '@sveltier/ui';",
		limit: '0.65 KB',
		external: [/\/core\//]
	},
	{
		// Its own code: the drag that holds the pointer, the keys, the ARIA values and the CSS of
		// the line, its press area and its bar.
		name: 'Splitter',
		code: "export { Splitter } from '@sveltier/ui';",
		limit: '1.9 KB',
		external: [/\/core\//]
	},
	{
		// Label, box, hint and error with the ARIA links (1.35 KB of JS), and five variants with
		// their focus and invalid states (1.15 KB of CSS). Every boxed field draws in it. The list
		// of field variants it hands to the development checks adds the last few bytes.
		name: 'Field',
		code: "export { Field } from '@sveltier/ui';",
		limit: '3.25 KB',
		external: [/\/core\//]
	},
	{
		// Submit and reset handling, the field registry and the disabled defaults; the fields
		// themselves are measured in their own entries.
		name: 'Form',
		code: "export { Form } from '@sveltier/ui';",
		limit: '1.1 KB',
		external: [/\/core\//]
	},
	{
		// Twelve columns on a CSS grid: the spans are variables that the media queries read
		// (0.8 KB of JS, 0.5 KB of CSS).
		name: 'Container, Row and Col',
		code: "export { Container, Row, Col } from '@sveltier/ui';",
		limit: '1.4 KB',
		external: [/\/core\//]
	},
	{
		// Most of it is what any Svelte component with rest props costs.
		name: 'Icon',
		code: "export { Icon } from '@sveltier/ui';",
		limit: '1 KB',
		external: [/\/core\//]
	},
	{
		// Rows that are text, links or buttons, with the current one marked, and content before,
		// inside at the end (detail) and after the row's action.
		name: 'List and ListItem',
		code: "export { List, ListItem } from '@sveltier/ui';",
		limit: '2.05 KB',
		external: [/\/core\//]
	},
	{
		name: 'ProgressLinear',
		code: "export { ProgressLinear } from '@sveltier/ui';",
		limit: '1.3 KB',
		external: [/\/core\//]
	},
	{
		name: 'ProgressCircular',
		code: "export { ProgressCircular } from '@sveltier/ui';",
		limit: '1.5 KB',
		external: [/\/core\//]
	},
	{
		// Its own code with the row styles it shares with Checkbox and Switch; the arrow keys are
		// the platform's. The validation is measured apart. Content at the end of each row
		// (append), lined up on the right, adds 0.12 KB.
		name: 'RadioGroup',
		code: "export { RadioGroup } from '@sveltier/ui';",
		limit: '3.05 KB',
		external: [/\/core\//]
	},
	{
		// Includes rovingFocus, which gives it one tab stop and arrow keys. The Tooltip of an
		// option with `tooltip` is measured in its own entry. The track that follows the variant
		// (a hairline for outlined, none for text and plain) took it past 2.6 KB.
		name: 'SegmentedControl',
		code: "export { SegmentedControl } from '@sveltier/ui';",
		limit: '3.2 KB',
		external: [/\/core\//, /\/components\/Tooltip\//]
	},
	{
		// The same modal shell as Dialog, against an edge; the primitives are measured apart.
		name: 'Sheet',
		code: "export { Sheet } from '@sveltier/ui';",
		limit: '4.3 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		name: 'Skeleton',
		code: "export { Skeleton } from '@sveltier/ui';",
		limit: '1.2 KB',
		external: [/\/core\//]
	},
	{
		// Its own code: the label row with the value, the range styled for both engine families and
		// the ticks. The validation is measured apart.
		name: 'Slider',
		code: "export { Slider } from '@sveltier/ui';",
		// Raised from 3 KB for the forced-colours track rules (#97): 3.09 KB measured.
		limit: '3.15 KB',
		external: [/\/core\//]
	},
	{
		// Its own code with the label row it shares with Checkbox, and the track drawn in the system
		// colours when colours are forced (0.1 KB). The validation is measured apart.
		name: 'Switch',
		code: "export { Switch } from '@sveltier/ui';",
		limit: '2.75 KB',
		external: [/\/core\//]
	},
	{
		// Includes rovingFocus, which gives the tab list one tab stop and arrow keys, the rules that
		// let the Tabs fill the height they are given, and the underline that slides over from the
		// old tab with the theme's timing (0.3 KB). Tabs with href render a navigation of links
		// instead, in the same row and underline (0.15 KB). The theme's timing it reads holds the
		// slower and loop periods too (0.02 KB). A row that scrolls fades at the ends that hide more
		// tabs and brings the chosen one in whole, and a tab gives under a press (0.4 KB).
		name: 'Tabs',
		code: "export { Tabs } from '@sveltier/ui';",
		limit: '3.7 KB',
		external: [/\/core\//]
	},
	{
		// Its own code: the Intl options with defaults that keep the data, the runs with a true
		// minus and a dimmed fraction, masking, the face (the theme's data face or the text's), and
		// the flash on the Web Animations API. The locale's cached formatters and the motion timing
		// are core and primitives.
		name: 'Amount',
		code: "export { Amount } from '@sveltier/ui';",
		limit: '1.8 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// Its own code: the direction, its colour and the arrow. The figure is an Amount,
		// measured in its own entry.
		name: 'Delta',
		code: "export { Delta } from '@sveltier/ui';",
		limit: '1.2 KB',
		external: [/\/core\//, /\/components\/Amount\//]
	},
	{
		// Its own code: the columns, their alignment, the sort with its comparator and the scroll
		// region (2.5 KB of JS), and 1.4 KB of CSS (sticky header and caption, pinned column with
		// its edge, sort arrow, current row, loading bar). Rows slide to their new places with
		// Svelte's animate: (0.7 KB, mostly Svelte's transition runtime, which an app with any
		// overlay or toast already loads). The numbers it shows itself take the data face. The locale
		// and the shared props are core, measured apart. Rows as blocks on a narrow box (stack)
		// add 1 KB: the block layout once for each of the three widths, as a container query cannot
		// take its width from a variable, and the roles that keep it a table. Where each column goes
		// in a block (primary, secondary, hidden) and leaving out empty cells, 0.1 KB. A whole row
		// pressed (rowHref, onrowclick): the name's link or button, the press passed on from the
		// row, a new tab for a press with Ctrl, Cmd or the middle button, and the pointer and hover
		// wash on the row, once more for each width, 0.5 KB.
		name: 'Table',
		code: "export { Table } from '@sveltier/ui';",
		limit: '7.5 KB',
		external: [/\/core\//]
	},
	{
		// Its own code: the options with the placeholder and the reset target, a choice its owner
		// refused put back, and the arrow, an inline SVG mask in the CSS. A press at an edge or on the
		// icon before it opens it too (0.1 KB). The Field and the shared validation are measured apart.
		name: 'NativeSelect',
		code: "export { NativeSelect } from '@sveltier/ui';",
		limit: '2 KB',
		external: [/\/core\//, /\/components\/Field\//]
	},
	{
		// Parsing in the locale, which checks the grouping so a misplaced separator is an error and
		// not a change of size, with its range and step checks; stepping by keys and buttons on the
		// step grid or through bands of steps, with the decimals of steps below a millionth; two
		// named buttons, and the hidden input that submits the plain number. The Field and the
		// shared validation are measured apart.
		name: 'NumberField',
		code: "export { NumberField } from '@sveltier/ui';",
		limit: '3.7 KB',
		external: [/\/core\/(?!form\/number)/, /\/components\/Field\//]
	},
	{
		// Its own code and the list it shares with Combobox: the keys of the APG select-only
		// combobox, typeahead on the labels and groups (3.7 KB of JS), and their CSS (0.95 KB).
		// On a phone the list spans the window down to the keyboard (0.3 KB). It opens at once from
		// the keyboard, and has taller rows on touch and a press on each (0.05 KB). The Field, the
		// placement, the layer stack and the motion are measured apart.
		name: 'Select',
		code: "export { Select } from '@sveltier/ui';",
		limit: '5.25 KB',
		external: [/\/core\//, /\/components\/Field\//, /\/primitives\//]
	},
	{
		// Its own code and the month grid it shares with the pickers: dates in UTC, the APG grid
		// keys, the locale's names and first day of the week in Gregorian years and Latin digits,
		// today in the locale's time zone, a selected range, and the CSS. The forced-colour
		// markers add 0.11 KB to each entry that uses the grid. The Button is measured apart.
		name: 'Calendar',
		code: "export { Calendar } from '@sveltier/ui';",
		limit: '4.65 KB',
		external: [/\/core\//, /\/components\/Button\//]
	},
	{
		// Its own code, the month grid and the date checks: reading a date typed in the locale's
		// order, with or without separators, a two-digit year only once the field is left, the
		// messages, a form reset, the popover wiring. The Field, the Popover and the Button are
		// measured apart.
		name: 'DatePicker',
		code: "export { DatePicker } from '@sveltier/ui';",
		limit: '6.4 KB',
		external: [/\/core\//, /\/components\/(Field|Popover|Button)\//]
	},
	{
		// As DatePicker, with two dates, their names, the order check, and moving from one date to
		// the other without leaving the field.
		name: 'DateRangePicker',
		code: "export { DateRangePicker } from '@sveltier/ui';",
		limit: '7.25 KB',
		external: [/\/core\//, /\/components\/(Field|Popover|Button)\//]
	},
	{
		// Its own code and the time checks: reading a time typed in any common way, the locale's
		// format and day periods, the spinbutton keys, the messages, a form reset. The Field is
		// measured apart.
		name: 'TimeField',
		code: "export { TimeField } from '@sveltier/ui';",
		limit: '3 KB',
		external: [/\/core\//, /\/components\/Field\//]
	},
	{
		// The date of a DatePicker and the time of a TimeField in one field, with the month grid,
		// both checks and the popover wiring. The Field, the Popover and the Button are measured
		// apart.
		name: 'DateTimeField',
		code: "export { DateTimeField } from '@sveltier/ui';",
		limit: '8.1 KB',
		external: [/\/core\//, /\/components\/(Field|Popover|Button)\//]
	},
	{
		// Its own code and the list it shares with Select: filtering without case or diacritics,
		// the keys of the APG combobox with list autocomplete, the IME guard, and the chosen label
		// selected on focus so typing replaces it, and on a phone the list across the window down to
		// the keyboard. It opens at once from the keyboard, and has taller rows on touch and a press
		// on each (0.05 KB). The Field, the placement, the layer stack and the motion are measured
		// apart.
		name: 'Combobox',
		code: "export { Combobox } from '@sveltier/ui';",
		limit: '5.25 KB',
		external: [/\/core\//, /\/components\/Field\//, /\/primitives\//]
	},
	{
		// Its own code: the tick's decimals and the smallest tick as the minimum. The NumberField
		// it renders, bands of steps included, is measured in its own entry.
		name: 'PriceInput',
		code: "export { PriceInput } from '@sveltier/ui';",
		limit: '0.55 KB',
		external: [/\/core\//, /\/components\/NumberField\//]
	},
	{
		// Its own code: the share buttons and their rounding down to whole steps, and its CSS. The
		// NumberField and the Button are measured in their own entries.
		name: 'AmountInput',
		code: "export { AmountInput } from '@sveltier/ui';",
		limit: '1.2 KB',
		external: [/\/core\//, /\/components\/(NumberField|Button)\//]
	},
	{
		// Its own code and CSS: the curves' maths, the lines that reuse them.
		name: 'Guilloche',
		code: "export { Guilloche } from '@sveltier/ui';",
		limit: '1.4 KB',
		external: [/\/core\//]
	},
	{
		// Its own code and CSS: the digit columns, and the face it takes from Amount's defaults. The
		// formatting is Amount's, measured in its entry.
		name: 'Odometer',
		code: "export { Odometer } from '@sveltier/ui';",
		limit: '1.5 KB',
		external: [/\/core\//, /\/components\/Amount\//]
	},
	{
		// Its own code and CSS: the dots, the keys, the shuffle and the keyboard, and an error
		// read as every field reads one.
		name: 'PinPad',
		code: "export { PinPad } from '@sveltier/ui';",
		limit: '3.05 KB',
		external: [/\/core\//]
	},
	{
		// Ledger and LedgerRow, with their CSS. The figure is an Amount, measured in its own entry.
		name: 'Ledger',
		code: "export { Ledger, LedgerRow } from '@sveltier/ui';",
		limit: '1.3 KB',
		external: [/\/core\//, /\/components\/Amount\//]
	},
	{
		// Its own code and CSS. The rows are LedgerRows, measured in the Ledger entry.
		name: 'Receipt',
		code: "export { Receipt } from '@sveltier/ui';",
		limit: '1.3 KB',
		external: [/\/core\//, /\/components\/(Amount|Ledger)\//]
	},
	{
		// Its own code and CSS: the events, their markers and the times, formatted by the locale.
		name: 'Timeline',
		code: "export { Timeline } from '@sveltier/ui';",
		limit: '1.9 KB',
		external: [/\/core\//]
	},
	{
		// Its own code: the mask, its timer, the eye whose slash is drawn, and its CSS. The Button is
		// measured in its own entry.
		name: 'SecureMask',
		code: "export { SecureMask } from '@sveltier/ui';",
		limit: '1.65 KB',
		external: [/\/core\//, /\/components\/Button\//]
	},
	{
		// Its own code, with the growing fallback for browsers without field-sizing, and the radius
		// cap that keeps it from turning oval in a theme with pill controls (about 20 B). The Field
		// and the shared validation are measured in their own entries.
		name: 'Textarea',
		code: "export { Textarea } from '@sveltier/ui';",
		limit: '1.55 KB',
		external: [/\/core\//, /\/components\/Field\//]
	},
	{
		// Its own code. The Field it draws in and the validation it shares with the other form
		// controls are measured in their own entries.
		name: 'TextField',
		code: "export { TextField } from '@sveltier/ui';",
		limit: '1.1 KB',
		external: [/\/core\//, /\/components\/Field\//]
	},
	{
		// The file input over the box, the chosen names, files set from code put in the input,
		// the clear button, the drop zone, and the accept check whose message names the
		// extensions (2 KB of JS), and their styles (0.85 KB). The Field and the shared
		// validation are measured apart.
		name: 'FileField',
		code: "export { FileField } from '@sveltier/ui';",
		limit: '2.9 KB',
		external: [/\/core\//, /\/components\/Field\//]
	},
	{
		// Its own code: the panel it shares with ContextMenu, with the entries grouped under their
		// headings (2.6 KB of JS, most of it the compiled rows with their icon, a path or a
		// component, shortcut, the tick and role of a checked item, and rows that are links with
		// their own click and Space), the trigger's arrow keys,
		// choosing and closing, and 0.9 KB of CSS. Roving focus, typeahead, placement, the layer
		// stack and the motion are primitives, measured apart. It opens at once from the keyboard,
		// and has taller rows on touch and a press on each (0.11 KB).
		name: 'Menu',
		code: "export { Menu } from '@sveltier/ui';",
		limit: '3.75 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// Menu's panel and CSS, which it shares (about 3.5 KB with them), and its own code: where
		// it opens, kept in the viewport, the right click and the keys on its targets, choosing and
		// closing.
		name: 'ContextMenu',
		code: "export { ContextMenu } from '@sveltier/ui';",
		limit: '4 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// The modal shell it shares with Dialog (about 2.6 KB with its CSS), the list helpers it
		// shares with Select and Combobox, and its own code (about 3 KB with 0.8 KB of CSS): the
		// search box, filtering, the keys, the shortcut and the rows with their groups, icons (a
		// path or a component) and shortcuts.
		name: 'CommandPalette',
		code: "export { CommandPalette } from '@sveltier/ui';",
		limit: '6.35 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// Its own code: which numbers show, the steps, and two Buttons with their props each (1.55
		// KB of JS), and 0.4 KB of CSS. The Buttons themselves are measured in their own entry.
		name: 'Pagination',
		code: "export { Pagination } from '@sveltier/ui';",
		limit: '2 KB',
		external: [/\/core\//, /\/components\/Button\//]
	},
	{
		// Its own code: the trigger wiring, focus in and back, and the panel with its widths. The
		// placement, the layer stack and the motion are primitives, measured apart.
		name: 'Popover',
		code: "export { Popover } from '@sveltier/ui';",
		limit: '2 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// useToast and ToastProvider: the queue, its timers and announcements with their live
		// regions, and the loading of the region. UIProvider includes it, so it also counts in the
		// core budget above. The region loads apart and is measured in the next entry.
		name: 'Toast (useToast, ToastProvider)',
		code: "export { useToast, ToastProvider } from '@sveltier/ui';",
		limit: '2 KB',
		external: [/\/core\/(?!toast\/)/, /\/primitives\//, /\/core\/toast\/ToastOutlet/]
	},
	{
		// The region that shows the toasts, loaded once the page is idle or a toast shows: the
		// list in the top layer, its actions, F8 and Escape, the room kept below it, and the
		// styles. The motion primitives are measured apart.
		name: 'Toast region (loaded apart)',
		code: "export { default } from '@sveltier/ui/core/toast/ToastOutlet.svelte';",
		limit: '2.75 KB',
		external: [/\/core\/(?!toast\/)/, /\/primitives\//]
	},
	{
		// Its own code: hover with its delay and grace, focus, the toolbar warm-up and the CSS fade.
		// Placement and the layer stack are primitives, measured apart.
		name: 'Tooltip',
		code: "export { Tooltip } from '@sveltier/ui';",
		limit: '1.7 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// Its own code: the shown nodes, the roving tab stop, the keys, opening and selecting, and
		// the rows with their chevrons and icons. Typeahead is a primitive, measured apart.
		name: 'Tree',
		code: "export { Tree } from '@sveltier/ui';",
		limit: '3.2 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// Its own code: the steps with their markers, connectors and hidden status, and going back.
		name: 'Stepper',
		code: "export { Stepper } from '@sveltier/ui';",
		limit: '2.6 KB',
		external: [/\/core\//, /\/primitives\//]
	},
	{
		// Its own code: the input over its boxes, the cleaning and the caret kept at the end. The
		// validation is measured apart.
		name: 'OtpInput',
		code: "export { OtpInput } from '@sveltier/ui';",
		limit: '3 KB',
		external: [/\/core\//]
	},
	{
		name: 'defineTheme (custom themes, adds the colour maths)',
		code: "export { defineTheme } from '@sveltier/ui';",
		limit: '1 KB'
	},
	...packs.map((pack) => ({
		name: `theme pack: ${pack}`,
		code: `export { ${pack} } from '@sveltier/ui/themes/${pack}';`,
		limit: '1 KB'
	})),
	{
		// A guard against accidental growth of the barrel: all five packs (about 4.5 KB) plus
		// the engine, the shared props CSS, locale, the primitives, the components, the form
		// fields, the error registry (about 1.3 KB of text, which apps only load if they import
		// it). The preload helper is shared with the app and not counted. It grows with every
		// module by design: no app loads it all, so it guards against a module that stops
		// shaking off, and moves with each release. The budget an app feels is the next entry's.
		name: 'index (everything)',
		code: "export * from '@sveltier/ui';",
		external: [/fallback\.js$/],
		// Raised from 94.5 KB for the swipe that closes a bottom Sheet on a touch screen
		// and the touch area of the modal close button.
		limit: '95.5 KB'
	},
	{
		// What a typical app loads first: the root provider with a theme pack, a button, two
		// fields, a table, a dialog and toasts. The toast region loads after the page is idle and
		// the overlay fallback only where CSS anchor positioning is missing, so neither counts.
		// Overlays growing out of what opened them and rows sliding when sorted add 0.3 KB; the
		// table's figures in the data face, 0.02 KB; a flush Button and a Select's listHeight, 0.05 KB;
		// a table's rows as blocks and a Select's list across a phone, 1.35 KB; where each column
		// goes in a block, 0.1 KB; a whole row pressed, 0.5 KB; the slower and loop durations of
		// the theme, 0.02 KB; a dialog that keeps to the window and scrolls inside it, 0.01 KB; a
		// Select's list no taller than the room beside its field when the window is short, 0.2 KB;
		// a loading Button in forced colours, 0.05 KB; a Select's list at once from the keyboard, with
		// taller rows on touch, 0.04 KB; a Select opened from anywhere in its box, 0.05 KB.
		name: 'typical app (UIProvider, monolith, Button, TextField, Select, Table, Dialog, toasts)',
		code: "export { UIProvider, Button, TextField, Select, Table, Dialog, useToast } from '@sveltier/ui';\nexport { monolith } from '@sveltier/ui/themes/monolith';",
		external: [/fallback\.js$/, /\/core\/toast\/ToastOutlet/],
		limit: '25.95 KB'
	}
];
