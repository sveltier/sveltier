# @sveltier/ui

## 1.2.5

### Patch Changes

- 1710dca: In forced colours, `Calendar` marks the chosen day by reversing the system text and background colours. Today keeps its ring, and available days show a dashed border on hover.
- b8c5ef5: In forced colours, `DateRangePicker` underlines the days between the two ends of a range, including while you choose the end date.
- 3305418: In forced colours (Windows contrast themes), `Slider` keeps a visible track: outlined, with the filled part in the highlight colour and a thumb that stands out from both.

## 1.2.4

### Patch Changes

- baa03c3: The close buttons of `Chip` and `Alert` take a press from the space around them, not only on the cross, so they are easier to hit with a finger. They look the same.
- baa03c3: In forced colours (Windows contrast themes), `OtpInput` no longer paints the code a second time over its first boxes, and a loading `Button` shows its spinner alone, without the label under it.
- 3ddad66: `Menu`, `ContextMenu`, `Select` and `Combobox` show and go at once when they are opened from the keyboard. Under the pointer they still grow out of what was pressed.
- 987215c: `llms.txt` names the agent skills for any Svelte 5 app and the command that installs them.
- e3c86bf: `Select` opens from anywhere in its box: a press on its arrow, its icon or its edges only focused it. So do `Combobox` at its edges, and `NativeSelect` at its edges and, where the browser lets a page open the list, on the icon before it.
- baa03c3: `Popover` shows the focus ring when it takes focus itself: opened from the keyboard, with nothing inside that can be focused.
- 189f609: The README says what its figures are measured against: plain Svelte and CSS, with no UI library.
- c06b6c5: In forced colours (Windows contrast themes), `Switch` keeps a visible track: outlined when off, filled with the highlight colour when on, with a thumb that stands out from both.
- 3ddad66: A row of `Tabs` that scrolls fades at an end that hides more tabs, in browsers with scroll-driven animations (Chromium and Safari 26), and brings the selected tab in whole, in every browser.
- 3ddad66: Rows of `Menu`, `ContextMenu`, `Select` and `Combobox` are as tall as a control on a touch screen, and show a press. `Tabs` and `SegmentedControl` give under a press as a `Button` does. A `PinPad` key no longer shrinks under reduced motion, and the eye of `SecureMask` draws its slash instead of swapping it in.

## 1.2.3

### Patch Changes

- 27527c2: `anchored()` places a scrolling element that fits neither above nor below its anchor on the side with more room, no taller than the room there. In a short window, such as a phone held sideways, the lists of `Select` and `Combobox`, `Menu`, `Popover` and the date pickers are placed beside the control that opened them and scroll inside, where they ran past the window's edge or over the control.
- 9b0c3ea: `Menu` outlines the focused item in forced colours (Windows High Contrast), so you can see which item the arrow keys move to.
- fed0c6e: Tabs: mark the selected tab in forced colours (Windows High Contrast).

## 1.2.2

### Patch Changes

- 0128c5e: `NavigationDrawer` passes the wheel on to the page when it has nothing to scroll. Before, Chrome kept the wheel in a short navigation, and the page did not move while the pointer was over it. A navigation that does scroll now passes the wheel on at its end as well; set `overscroll-behavior: contain` on `.sv-navigation-drawer__content` to keep it.
- 0128c5e: `Dialog`, `Sheet` and the modal `NavigationDrawer` stay inside the window when they hold more than fits: the body scrolls, and the title and the actions stay in place. Before, the panel grew past the window and the rest could not be reached.

## 1.2.1

### Patch Changes

- 767dce0: `ProgressLinear` is drawn in forced colours (Windows High Contrast): an outline marks the track, and the bar takes the system highlight colour.
- 3ca20f8: `Splitter` ends a drag when it becomes `disabled`: the pane stays where it is, and `onchange` reports its size once if it changed.

## 1.2.0

### Minor Changes

- 05d9878: Add `Splitter`, the line between two panes that resizes one of them: dragged with a pointer it holds, or moved with the arrow keys, Home and End, as the ARIA window splitter. `value` is the pane's size in pixels, bindable, between `min` and `max`; `onchange` reports it once the line is let go. `orientation="horizontal"` lies between rows, and `reverse` sizes the pane after the line.

## 1.1.0

### Minor Changes

- 353ff36: `npx sveltier init` sets up `UIProvider` with the Monolith theme pack in the root layout when it has none: it wraps the layout's children, or writes `src/routes/+layout.svelte` in a SvelteKit app that has no root layout. A layout it cannot change safely is left as it is, with what to do, as before. The agent docs ask for the pages a task needs in one step, say `dist/` is not the API, and say figures and dates are written in `en-US` unless a provider sets the locale.
- bb2321e: New `npx sveltier check`: an agent cannot see the pages it builds, so the command looks for it. In `src/` it reports colours typed by hand, spacing off the scale, Svelte 4 syntax, a root layout without `UIProvider`, and markup a component already makes. With `--url` it opens each page of the running app in the app's own Playwright, in light and dark at 375 and 1280 px, and reports axe violations (when the app has `axe-core`), parts that stay light in dark mode, sideways scrolling on a phone, focus without a visible ring, console errors and Sveltier warnings, with a screenshot of each view in `.sveltier/check/`. It exits with 1 on errors; `--json` gives the findings to tools. The package keeps zero dependencies. The `AGENTS.md` section and the skill tell agents to run it after each page.

### Patch Changes

- fb2f3db: The packaged `llms.txt` and `llms-full.txt` open with what Sveltier is for: the UI framework for AI coding agents, on Svelte 5.
- e66f106: The README says what an agent leaves you with Sveltier, measured over 20 tasks.

## 1.0.0

### Major Changes

- c8bb86c: Sveltier 1.0: the API is stable. From here, a minor or patch update never breaks code that uses the public API: the exports and props with their types and defaults, the `--sv-*` custom properties (the theme contract, the colours and the shared scale) and the `SVxxxx` error codes. A renamed prop keeps working, marked `@deprecated` and with a warning in development, until the next major version. Class names and markup are not part of it.

  The package ships `api.md`, the whole public API on one page, written by the build: every export, every prop with its type and default, the custom properties and the error codes. The docs have a Versioning page that says what is covered.

  There is nothing to change from 0.2.

## 0.2.0

### Minor Changes

- f778455: Breaking: the text colour on a filled colour is now `--sv-color-on-<name>` (`--sv-color-on-primary`), not `--sv-on-<name>`. Every colour of a theme is named `--sv-color-` and its key, so the names can be guessed. Rename the variable in your own CSS.

  `color` takes `on-<colour>`, which draws in the text colour of that fill: a pattern or a button on a card filled with `primary` takes `color="on-primary"`. `SecureMask` takes `color` for its reveal button.

- 9215198: Breaking, for one name per thing across the API:

  - `Divider` takes `orientation="vertical"` in place of `vertical`, as `Stepper` does. The shared list is the new `ORIENTATIONS` export, with the `Orientation` type; `STEPPER_ORIENTATIONS` and `StepperOrientation` are gone.
  - `Table` holds the rows whose detail shows in `expanded` (was `open`), the name `Tree` uses: `bind:expanded`.
  - `PinPad` `error` takes what every field's `error` takes: a message, a list of messages of which the first shows, or `true` for wrong without a message.
  - The `dismissable` and `typeahead` primitives take `ondismiss` and `onmatch` (were `onDismiss`, `onMatch`), lowercase like every other callback.

- 774b4ef: `RadioGroup` takes an `append` snippet, called with each option, for content at the end of its row lined up on the right, such as the price of a delivery option. It is part of the radio's label, so it is read out with it and a press on it chooses the option.
- 84bebd7: `sortItems(items, columns, sortBy, locale?)` gives the items in the order a `Table` shows them for `sortBy`, for an app that pages a long list: sort the whole list with it, then give the Table the page.

### Patch Changes

- a058553: In development, a `Badge` that holds text but has no `content` or `dot` warns (SV4015) and points to `Chip` for a status or a tag. A `Divider` given `vertical` and a `Table` given `open` warn with their new names (SV4008).
- 101962e: Every prop and field in the types says what it does: option `value` and `disabled`, `Slider` `min` and `max`, `DateRange` `start` and `end`, `TableSort` `direction`, and the attributes a `Field`, a trigger or a context menu target receives.
- 8c8a0b8: The docs that ship with the package say how to test a Toast, a SecureMask and the CommandPalette shortcut, how to keep a NumberField from being empty, and that the progress components are `ProgressLinear` and `ProgressCircular`.

## 0.1.7

### Patch Changes

- 130e393: A current Table row (`aria-current` from `rowAttributes`) is marked by a wash of the table's colour alone, with no bar at its start. The neutral hover wash stays apart from it by hue.

## 0.1.6

### Patch Changes

- 27cf6b4: Motion that feels like a response. Menus, dialogs, sheets, toasts and tooltips go quicker than they come, so a closed surface gets out of the way; a sheet slides in over the slow duration and never lifts off its edge on a theme whose curve overshoots. A new toast comes up from its own height. The command palette opens and closes at once. A tooltip shows with no fade from the keyboard or right after another one.

  A pressed Button or pressable Chip shrinks to 97% instead of moving down a pixel: the new `--sv-press-scale` token holds it (1 under reduced motion) and replaces `--sv-press-offset`. Monolith and Maison ease out harder with the same durations: `cubic-bezier(0.236, 1, 0.382, 1)` and `cubic-bezier(0.382, 0.764, 0, 1)`.

  Hover and press washes fade in on close buttons, the Accordion header, toast actions and the BottomNavigation icon, as they do on buttons; checkbox, switch and radio washes fade too, and the radio dot grows in. A field's error rises into place, a dismissed Alert fades out, a Chip's check and a new Badge grow in, and the calendar's weeks slide a little when its buttons step a month. The Tabs mark turns from where it is when another tab is chosen mid-slide, and progress loops run at an even pace.

## 0.1.5

### Patch Changes

- bf82bc6: Chip takes `hideCheck`, which leaves out the check a filter chip shows while on, for a row where exactly one is on and the fill already says which. The chip keeps its `prepend`, and screen readers still hear the state from `aria-pressed`.

## 0.1.4

### Patch Changes

- 2fab167: Chip takes `offVariant`, the variant of a filter chip while it is off. It stays `'outlined'` by default; `offVariant="text"` gives a quiet off state with no outline and no fill, for a long row of filters, while the chips that are on keep their variant and check. Set it app-wide with `defaults={{ Chip: { offVariant: 'text' } }}`.
- 5e8ad7b: A filter Chip calls `onchange` with the state a press asks for. Bound through a getter and a setter, as when the app decides the state, a refused change used to report the old state. The docs show how to own the state of a row of filters, such as one where exactly one is on: `bind:selected={() => status === 'fired', (on) => on && (status = 'fired')}`.
- 6269b0b: The Table docs say that a column lines up by its value, not by the text `format` makes of it: a timestamp shown as a date still lines up at the end like a number, so give that column `align: 'start'`.
- ae3d788: Tabs take `mark`: `'underline'`, the default, or `'background'`, a wash of the tab's colour behind the selected tab on a list with no hairline, for tabs that read as a set of choices. The wash slides between tabs as the underline does. The values are exported as `TABS_MARKS`, and `defaults={{ Tabs: { mark: 'background' } }}` sets it app-wide.

## 0.1.3

### Patch Changes

- 597fd0f: SegmentedControl takes `label` and `hint`. The label shows above the group in the theme's label voice, as a field's label does, and names the radio group; the hint goes under it as its description. A segmented control in a form row now lines up with the fields beside it. With a label or a hint, `class` and `style` go to the field around the group.
- ac6e284: Table rows can open a detail right under themselves. Give the table a `detail` snippet: the row's name becomes a button with a caret, a press on the row opens its detail across the table (or under its block on a stacked table), and `close()` closes it and gives the focus back to the row. `open` holds the `itemKey` value of the open row, so it stays open while the table sorts and while live items are replaced; `multiple` lets several rows be open at once. New dev warnings: SV4013 (a detail with `rowHref` or `onrowclick`) and SV4014 (a detail without `itemKey`).

## 0.1.2

### Patch Changes

- 4c0ca25: Ship a DESIGN.md for each theme pack, in `design/<pack>.md`: the pack's colours, type, space, corners and motion in the open format coding agents read for how an app looks, each value with the `--sv-*` variable to use instead. `npx sveltier init` now writes it to the app's `DESIGN.md` when the root layout uses a pack as it ships (or has no provider yet, which gets Monolith). An app whose themes are its own, made with `defineTheme`, gets none, since a pack's would describe another look; a DESIGN.md the app wrote itself stays as it is. The AGENTS.md section and the skill point agents at it.

## 0.1.1

### Patch Changes

- d3b0c85: The docs for coding agents (the `AGENTS.md` that `npx sveltier init` writes, the Sveltier skill and `llms.txt`) list the spacing scale, `--sv-space-2` to `--sv-space-144`. Agents that saw only `--sv-space-*` wrote `--sv-space-4` and `--sv-space-6`, which do not exist, so their spacing fell back or vanished.
- a8bf375: `BottomNavigation` takes `rounded`, for the corners of the marker behind the current destination's icon. `true`, the default, keeps the pill; a size takes the theme's radius, so a square-cornered theme can set `defaults={{ BottomNavigation: { rounded: 'md' } }}` once and the marker matches the rest of the app.

## 0.1.0

The first release of Sveltier, a Svelte 5 UI framework built for AI coding agents.

- **60+ accessible, typed components** for SvelteKit and Vite: layout, forms, overlays, tables and a finance set.
- **Docs for agents in the package**, generated from the types: `llms.txt`, `llms-full.txt`, one Markdown page per component and `components.json`. `npx sveltier init` points an app's agents at them.
- **Errors that say how to fix them**: stable `SVxxxx` codes, the valid values and a link, plus development warnings for what types cannot catch.
- **Five theme packs** in light and dark, with no flash on first paint, server rendering included.
- **Zero runtime dependencies**, and a size budget on every entry.

From this version on, a patch release does not break your code. A breaking change comes in a minor version, with upgrade notes. The changes made during the alpha are listed below.

## 0.1.0-alpha.25

### Minor Changes

- 79dcf9b: Two motion tokens join the theme contract. `--sv-duration-slower` (610ms in Monolith, Aurora and Milano, 987ms in Heritage and Maison) times an entrance that crosses the screen or reveals a page, and collapses to near zero under reduced motion like the other durations. `--sv-duration-loop` (1618ms) is the period of an indicator that loops: under reduced motion it turns φ² slower (4236ms) instead of collapsing, so a spinner never spins flat out. The spinners of Button and ProgressCircular, the indeterminate ProgressLinear, the loading bar of Table and the sweep of Skeleton take their period from it. `motion(element)` also returns `slower` and `loop`. A theme written out in full, without `defineTheme`, needs the two new variables.

### Patch Changes

- 0f9904e: The package's README on npm opens with the project's card and links, and lists BottomNavigation and bars that hide on scroll; its npm keywords name SvelteKit, TypeScript, accessibility, theming and AI coding agents.

## 0.1.0-alpha.24

### Minor Changes

- 83d17f1: `hideOnScroll` on `AppBar`, `AppFooter` and `BottomNavigation`: the bars slide out of the way while the page is read on and come back as it moves up, as reading apps do. `true` hides them at every width, a breakpoint only below its width. A bar comes back near the top of the page and stays while it holds the keyboard focus or an open menu; the page travels a few pixels one way before the bars follow; under reduced motion they do not slide. While the bottom navigation is away, a sticky footer takes its place and toasts take its room. All three can be set through `defaults`. A new dev warning, SV4012, names a bar given `hideOnScroll` without `sticky`.

## 0.1.0-alpha.23

### Minor Changes

- 97e7337: SegmentedControl: the track behind the options follows `variant`. `outlined` draws a hairline around the row with no fill, and `text` and `plain` have no track; `elevated`, `flat` and `tonal` keep the filled track. Set it for a whole app through `defaults` on `UIProvider`.

## 0.1.0-alpha.22

### Minor Changes

- 300546f: Table takes `rowHref` and `onrowclick`, so a whole row is pressed: the row's name, its `rowHeader` cell or its first, becomes the link or the button, and a press anywhere else on the row presses it, keys and all, but on a link or button of a cell or at the end of a text selection. A whole block of a stacked table is a link, as a list's row is. A pressed row takes the pointer and the hover wash.

## 0.1.0-alpha.21

### Minor Changes

- 1381359: Table columns take `stack: 'primary' | 'secondary' | 'hidden'`, where the column goes when the table shows its rows as blocks: `'primary'` on the first line beside the row's name, `'secondary'` on a line under the name without its label, `'hidden'` out of sight but still read by screen readers. It replaces the column's `primary: true`, which now warns and does nothing.

### Patch Changes

- 0abaedc: Table: in a stacked block, a column whose cell shows nothing for a row leaves out its line instead of a label with no value, and a value too long for its label's line starts at the start of its own line instead of ending ragged at the end.
- 7300ab5: Table: in a stacked block, two or more `primary` columns now share the first line beside the row's name, each in its own column, instead of one under the other.

## 0.1.0-alpha.20

### Minor Changes

- 8c08b96: Select and Combobox: on a phone (a window narrower than 600px) the list opens across the window, right under the field, with taller rows, so the options that match stay where the eye is however few they are. It reaches down to the bottom of what the window shows, or to the on-screen keyboard rather than behind it, and moves a field low on the page to the top first. `listHeight` caps it too.
- 2c6a7e2: Table: `stack` shows each row as a block when the table's box is narrower than `'sm'` (600px), `'md'` (960px) or `'lg'` (1280px). A block puts the row header and the columns marked with the new `primary` prop on its first line, and every other column under them as its label and value; the sortable headers become a row of buttons. It goes by the width of the box, in CSS only, and keeps the table's roles.

## 0.1.0-alpha.19

### Minor Changes

- b2eb714: Button takes `flush`: the inline padding of a `text` or `plain` button reaches out past its box, so its label lines up with the text around it, as at the head of a table cell, and the button is as wide as its label in a grid. A dev warning names the variants it is for.
- 9654de0: Select and Combobox take `listHeight`, the most height of the open list as a CSS length (`'60dvh'`), so a long list shows more options at once. It is never taller than the window.

### Patch Changes

- 415b70f: A Card's `append` wraps under the title and the subtitle when the card is too narrow for both, instead of squeezing the title into a few words a line.
- 026ccf9: Coming to a Combobox with a value, by a click or the keyboard, selects the chosen label, so what is typed replaces it instead of joining it.

## 0.1.0-alpha.18

### Minor Changes

- f641e1a: New `BottomNavigation`: a phone's three to five main destinations along the bottom of the screen, each an icon over a short label, the page shown marked `current` (`aria-current="page"`). It shows below its `breakpoint` (`md` by default) and is left out from it up, in a navigation landmark named "Main". In an `AppLayout` it takes a row under the content and the footer: `Main` takes the height it leaves with `fill`, and otherwise it stays at the bottom of the window while the page scrolls. Below its breakpoint the app bar's `nav` gives way to it, a sticky `AppFooter` sits on top of it, toasts and scrolled-to content keep clear of it, and the bottom safe-area inset is added under it.
- 2446f53: A SegmentedControl option takes `tooltip`: a short text the theme's Tooltip shows on hover and on keyboard focus of that radio, read by screen readers as its description, such as the full name of a short label. An `aria-describedby` in the option's `attributes` is kept beside it.

## 0.1.0-alpha.17

### Minor Changes

- fb37969: Menu and ContextMenu items take `href` (with `target` and `rel`) and render as links, so a page can be opened in a new tab and preloaded. Enter, Space or a click follows the link, closes the menu and calls `onselect`; a click with a modifier key is left to the browser and the menu stays open. `current` marks the link to the page shown with `aria-current="page"` and a tick. In development, a link with `checked` or `radio`, or `current` on an item that is no link, warns (SV4011).

## 0.1.0-alpha.16

### Minor Changes

- 907dbae: `SegmentedControl` takes `activation`, as `Tabs` does: `manual` moves focus with the arrow keys and picks on Enter or Space, for a choice that changes the page such as a language switch. The docs show a value the app owns bound through a getter and a setter, so the control checks only what the app gives.

### Patch Changes

- 1251445: The docs inside the package now hold every code sample of each docs page, under the heading of its section ("More examples" in `docs/<group>/<page>.md`, `examples` in `components.json`), and tables for the types of list items and options: `TabsItem`, `SegmentedControlOption`, `NativeSelectOption`, `MenuHeading`, `MenuSeparator`, `TableKeyColumn`, `TableValueColumn`, `TableSort`, `DateRange`, `ContextMenuTargetAttributes`, `VirtualItem` and `ScrollToIndexOptions`.
- 7be2dd5: Tabs of links mark no tab as the current page when `value` matches none of them, as on a page that is none of the links'. Tabs with panels still fall back to the first enabled tab.

## 0.1.0-alpha.15

### Minor Changes

- bd14b24: Accordion takes a `header` snippet, which renders each header in place of its item's `label`: for a header with parts in colour, such as a Delta, or a tag. Its text names the header.
- 5f7c61b: Figures are set in the theme's data face (`font-data`): Amount, Delta, Odometer, the value of a number field (and so of PriceInput and AmountInput), and the numbers a Table shows itself. Before, they took the font around them, and no component used the data face. For a figure inside a sentence, `font="inherit"` takes the font of the text around it; it is an Amount default, so `DefaultsProvider` sets it for a part of the page, and Delta and Odometer follow it.
- 78c7dd7: An active ListItem that is a button is marked `aria-current="true"`, as an active link is marked `aria-current="page"`, for the row that is open, such as the current lesson. A new `detail` snippet puts content at the end of the row inside its link or button, such as a count or a progress, so it is part of the row's name; `append` stays outside, for controls.
- c4b81b8: A SegmentedControl option takes `attributes` for its radio, such as `lang`, `title` or an `aria-label` that says more than a short label (`{ 'aria-label': 'EN · English', lang: 'en' }`). Its role, state and handlers stay the control's.
- 7384342: SegmentedControl takes `wrap`: the options flow onto more lines when they do not fit, each as wide as its label, for many options or labels with counts in a narrow space. The selected one is painted in place instead of sliding, every arrow key moves, and it stays one tab stop.
- f526c72: Tabs can be links between pages: give each item an `href` and the Tabs become a navigation (`<nav>`), each link a stop in the tab order, the one of `value` marked `aria-current="page"` under the same underline, and no panel. Set `value` from the route.

### Patch Changes

- 4f9d9e5: A ButtonGroup joins its Buttons when they are the triggers of Tooltips. Each Tooltip puts its bubble beside its Button, so the group's first, last and neighbour rules met the bubbles instead: doubled borders and rounded inner corners. They now count Buttons only.

## 0.1.0-alpha.14

### Minor Changes

- aac2ea4: Card's title is an `<h2>` by default, so a card is in the page's outline without `level`. Set `level={3}` for cards under a section's `<h2>`, or `level={false}` for styled text. `level` can also be set for a part of the page with `DefaultsProvider`.

### Patch Changes

- 645b375: In development, the first component that renders with no theme warns once (`SV1008`), with the root-layout setup that fixes it. Before, such a page raised nothing and only looked unstyled. A page themed by a provider, or by `themeCss` without one, stays quiet.

## 0.1.0-alpha.13

### Minor Changes

- 5d0c479: Overlays grow out of what opened them and shrink back into it as they close, so the eye can follow where they came from. Dialog grows out of the control that opened it (its trigger, `returnFocus`, or what had focus), Popover, Menu and the Select and Combobox list out of their trigger, and ContextMenu out of the pointer. Sheet keeps sliding from its edge. The new `grow` transition does it for your own elements: `transition:grow={{ from: () => button }}`. It scales about the source's centre, from the source's size (never below 38.2%) up to 94.4%, and pops in place when there is no source.
- 421a011: Table rows slide to their new places when the order changes, whether a header sorts them or the data comes in a new order; a table of more than 89 rows jumps, so it sorts fast. Rows now paint the table's surface, so rows sliding past each other do not show through. The new `move` function does the same for an app's own keyed lists: `{#each rows as row (row.id)}<li animate:move>…</li>{/each}`.
- d342c5e: Tabs slide their underline from the tab that was selected to the new one, instead of scaling one underline out and another in. It moves between the two tabs' centres and widths with the theme's timing, and jumps under reduced motion.

### Patch Changes

- f2e170b: The docs for coding agents lead with the app's one-time setup. The `AGENTS.md` block that `npx sveltier init` writes opened with "This app's interface is built with Sveltier", which agents took to mean the app was already set up: in tests with a coding agent, a quarter of the pages written with the block in place had no `UIProvider`, so they rendered without the theme, and nothing failed. The block, the skill and `llms.txt` now say first that the root layout wraps everything in `UIProvider` with a theme pack, with the code, and to check it is there before building a page. Each Markdown page in the package names it too, for an agent that reads one page and nothing else.
- 7247676: The docs of `Card` say that its `title` is styled text unless `level` makes it a heading, so a card whose title names the page or a form needs `level` to be in the page's outline.
- 92e5f47: `npx sveltier init` says when the app's root layout (`src/routes/+layout.svelte`, or `src/App.svelte` with Vite alone) has no `UIProvider` yet, since a page without it renders with no theme and raises no error.

## 0.1.0-alpha.12

### Patch Changes

- f989f90: `FileField` clears its input without a `DataTransfer` when code sets `files` to an empty list, as its clear button does. An app's unit tests in a DOM without `DataTransfer`, such as jsdom, no longer throw when the page clears the field.
- 30a835e: `FileField`'s message for a file of another kind names the extensions in `accept`, joined in the locale's words: "Choose a file of type .png or .jpg" where it showed the raw `image/png,.png,.jpg`. With no extensions it names the media types. The locale's `fileType` message still changes the words.
- 6933aa4: `npx sveltier init` installs one copy of the skill. In a workspace whose root and app folder both have a `.claude`, it went into both, and agents saw two Sveltier skills. It now goes in the root's `.claude`, or the app's when the root has none, and init names a copy an earlier run left in the app's folder.
- a410311: A field's message no longer swallows the click of a button below it. When the user changed a field with no hint and then pressed a button under it, the press took focus away, the message added a line under the field, and the button moved before the release, so the click landed elsewhere. When a press takes focus away, the message now waits for its click (or, for a press that makes no click, a moment after the release). Leaving by the keyboard shows it at once, as before.

## 0.1.0-alpha.11

### Minor Changes

- 92b1a77: New `FileField`: a file to choose, in the same field as a TextField. The control is the platform's own `<input type="file">` over the whole box, so the keyboard, screen readers, `required`, `accept` and form data work as they do natively, while the box shows "Choose a file" and the chosen names (or how many). `files` is a bindable array and `onchange(files)` is called when the user chooses, drops or clears; files set from code go into the input, so a form submits what the field shows. `drop` makes the box a taller place to drop files, marked while one is dragged over, and a dropped file of a kind `accept` does not name is an error. A clear button empties it. Label, hint, error, rules and the Field's look work as on every field.
- 22416ac: Menu and ContextMenu items can show whether they are on. `checked` makes an item a `menuitemcheckbox` with a tick when on; `radio` makes it a `menuitemradio`, one choice of its group (the items between two headings or separators), with a tick on the checked one. The app keeps the state and updates it in `onselect`. Labels line up once one item can be checked. In development, a group that mixes radios with other items, or checks more than one, warns (SV4009).
- 413c1d9: Table columns take `pinned`: the column stays at the start of the box while a wide table scrolls across under it, so on a narrow screen every row keeps its name in view. Pin the `rowHeader`; a table pins one column, and a development warning (SV4010) names the columns when more than one is pinned. Once the table scrolls across, a hairline marks the pinned column's edge, and the caption's words stay in view as well. Row washes (hover and `aria-current`) now paint as an image over the cell, so a pinned cell keeps its surface under them.

### Patch Changes

- 98b96aa: Switch, Checkbox, RadioGroup and NativeSelect show their owner's state again when it refuses a change. Bound through a setter that keeps the state (`bind:checked={() => on, (next) => save(next) && (on = next)}`), the control used to keep showing the user's change; it now goes back, dash and all for a Checkbox, and `onchange` is not called for a change that did not happen.

## 0.1.0-alpha.10

### Patch Changes

- 663f29e: Number fields (NumberField, PriceInput, AmountInput) no longer read a separator that breaks the grouping as a group. In vi-VN, where a point groups thousands and a comma is the decimal, "0.5" was read as 5 and "1352.6" as 13526, and a price became ten or a thousand times larger with no error. Each group after a separator must now have three digits (two, then three, for Indian grouping), and nothing may group after the decimal separator. Text that breaks this is not a number: the field says so, with an example in the locale's format ("Enter a number, such as 1.234,5"). The same holds in en-US, where "1,5" was read as 15. The `badInput` message takes an `{example}`.
- 2ec9479: Steps and ticks below a millionth keep their decimals. Their count was read from how `String` writes the step, and `String(1e-7)` is `"1e-7"`, so AmountInput's shares rounded to 0, PriceInput showed a 1e-8 tick's prices with no decimals, NumberField's keys stepped to 0, and Slider's tick marks all sat at 0. The decimals now count the exponent, for the lots and ticks of coins traded in units of 1e-8.

## 0.1.0-alpha.9

### Minor Changes

- 60c5968: A `List` with `nav` in `AppBar`'s `nav` lays out in a row: the rounded rows and the active wash it has in the drawer, each row as wide as its text, and `ListItem active` marked as the current page (`aria-current="page"`). The same links serve the bar and the drawer, so a `modal` drawer and the bar can share one snippet.
- b073542: `AppBar` takes a `prepend` snippet for the app's mark: after the menu button and before the title, at every width, usually a link home with the logo and the name. A brand no longer has to be written twice, once in `nav` for wide screens and once more for narrow ones.
- 80ebd0c: New `AppFooter`: a status bar along the bottom of an `AppLayout`, one line a control tall, such as a market clock or the state of a connection. The layout places it under the content, as wide as the bar (beside a drawer written first), and it is the page's contentinfo landmark, which a footer inside `Main` is not. `sticky` keeps it at the bottom of the window while the page scrolls, and a drawer under the bar leaves room for it. Its `density` and `sticky` can be set for a subtree with `DefaultsProvider`.
- 80e178d: `AppLayout` takes `fill` for an app whose panes scroll on their own, such as a trading terminal: the layout is the window's height and the page never scrolls. Main takes the height the bar leaves and scrolls on its own when its content is taller; content with `block-size: 100%` fills it, and the drawer fills its area. A breakpoint fills only from its width up (`fill="md"`, from 960px): below it the page scrolls, so a phone's browser bars collapse as the page moves. The switch is in CSS, so the server renders it right. The bar's height, `--sv-app-bar-height`, is now documented for content that places itself under a sticky bar.
- 6d4cf91: Toasts keep clear of an `AppFooter` on their own, at their usual distance above it, whatever its density. A Toast `inset` is no longer needed for it; when one is given, the toasts take the larger of the two.

### Patch Changes

- 7637d5c: The code samples in the packed docs (`llms-full.txt`, `docs/*.md`) are compiled before each release, so each one runs as written when copied alone: every sample imports what it uses and declares the values it reads. Samples that leaned on names they never defined (an icon path, a `user`, a `loading` flag, the page's own components) now define them, and a few JavaScript samples are TypeScript where they need types. The `keymap` sample uses block bodies, since a handler that returns a value other than `false` does not fit `KeyHandler`. The samples are indented with tabs, as Prettier and `sv create` write them.
- 7bc09a0: Visually hidden text no longer adds a pixel to the page's height. The toast live regions, which stay in the page since the toast region loads apart, made an app whose content is exactly the window's height scroll by 1px. The hidden box now has `margin: -1px`, so it stays at its place without reaching past the content.

## 0.1.0-alpha.8

### Minor Changes

- 9b1211b: **Breaking:** an Accordion item names its header with `label`, as a tab does, instead of `title`. `title` does nothing now and warns in development (SV4008) with the new name. Timeline items keep `title`: theirs is a heading.
- a9c8e75: Checkbox, Switch and RadioGroup: `onchange` receives the new value when the user changes it, as on Select, Combobox and the date fields: `checked` for Checkbox and Switch, the picked value (in its type) for RadioGroup. It is not called when the value is set from code. Before, a caller's `onchange` reached the input as a DOM event on Checkbox and Switch, and was dropped on RadioGroup; a handler that read `event.currentTarget.checked` now takes the boolean instead.
- 8d0f122: Every field's `onchange` receives its value, as Select, Combobox, Switch and the date fields' already do. TextField and Textarea call it with the text when the user leaves the field after changing it. NumberField, PriceInput and AmountInput call it with the number when it is committed: on leaving after typing, on each step, and on a share; `null` once emptied. Slider calls it on release. NativeSelect calls it with the value in its type, OtpInput with the code (`oncomplete` is unchanged), and a filter Chip with `selected`. None is called when the value is set from code. **Breaking:** a DOM `onchange` passed to these fields now receives the value instead of an event; `oninput` is still the DOM event.
- bfe4acd: Menu, ContextMenu and Tree take `size`, as Select and the fields do: it sets the text and the rows, a row being a step lower than a control of the same size. The default, `md`, keeps them as they were.
- c42d9d9: **Breaking:** Select and Combobox take their choices as `options`, as NativeSelect, RadioGroup and SegmentedControl do and as their `option` snippet already said. The type is `SelectOption`. `items` does nothing now and warns in development (SV4008) with the new name; `SelectItem` stays a deprecated name for `SelectOption` until beta.

### Patch Changes

- e7a99d9: Delta: a change that rounds to zero at the digits shown is no change. 0.00001 as a percentage with two decimals reads "0.00%" and is now muted, with no arrow; it took the up colour before, from the raw value, while its sign followed the rounded figure.
- 562547b: NavigationDrawer: `onclose` tells why the modal drawer closed itself, as Dialog, Sheet and Popover do: `'escape'`, `'outside'`, or `'action'` when a link in it is followed.
- 2631755: Menu, ContextMenu, Tree and CommandPalette: an item's `icon` accepts the components of any icon set in TypeScript. It was typed `Component<object>`, which turned away components whose props take every SVG attribute, such as phosphor-svelte's, so they needed a cast. It is now `Component<any>`.
- 3eb3872: The conventions in `llms.txt` and `components.json` state the naming rules agents can carry from one component to the next: choices are `options` and other lists `items`, a control's text is `label` and a heading `title`, and every field calls `onchange` with its value.
- 6027d96: The docs in the package mark the props a component requires, such as PriceInput's `tick`: `(required)` after the name in the Markdown prop tables, `required: true` in `components.json`, and those props listed first. Before, only the types said so.
- 9358d2c: The toast region, with its styles and motion, is no longer part of what every page loads first: it loads once the page is idle, or as soon as a toast shows if that is sooner. The live regions that read toasts out stay in the page from the start, so the first toast is read out all the same. The core every app loads (UIProvider) drops from 7.25 KB to 5.6 KB gzipped.
- 3914cfe: Tooltip: development builds warn (SV4007) when the control's `aria-describedby` replaced the tooltip's id, as one written after the trigger's attributes does, for a Badge's count say, and the tooltip was no longer read. The warning shows how to join the ids, and the Badge and Tooltip docs show a button described by both.

## 0.1.0-alpha.7

### Minor Changes

- fd87d57: AppLayout: links in the bar on a wide screen, a modal drawer on a phone. `AppBar` takes a `nav` snippet: links across the bar, in a navigation landmark, that show only while the menu button does not, from the drawer's breakpoint up. `NavigationDrawer` takes `modal`: below its breakpoint it opens from the menu button as before, and from the breakpoint up there is no drawer. Together they keep one frame at every width, so a phone turned to landscape does not rebuild the page.
- 8989bdb: Menu, ContextMenu, Tree and CommandPalette: an item's `icon` takes an icon component of any set as well as an SVG path, such as `{ label: 'Markets', icon: ChartLine }` with phosphor-svelte. The component is drawn in the box of a path icon, at the size and colour of the text, whatever size it draws itself at, and hidden from screen readers.
- 00abf75: Add LocaleProvider: a part of the page in another locale. Figures and dates inside it (Amount, Delta, Odometer, tables and fields) are formatted with the `locale`, `currency` and `timeZone` it sets, and everything it leaves out comes from the provider above, messages included. An app in Vietnamese can then show a market table with figures in English digits, `76,088.0` and `+0.60%`, while its labels stay Vietnamese. It renders no element.
- 8871a63: Table: a column's `cell` snippet receives the column after the row's item, so one snippet serves columns built from data: a column per venue, say, reading `column.id`. Snippets that take only the item keep working.
- a4e18cd: Tabs: `fill` makes the Tabs take the height they are given. The tab list stays and the selected panel takes the rest. The panel's last child stretches into it, so a Table there scrolls in its own box under a sticky header, while filters above it stay put.
- 797a354: Toast: the `inset` default keeps the toasts above a bar the app keeps along the bottom of the screen, such as a status bar: `defaults={{ Toast: { inset: 22 } }}` lifts them by its height in px, at their usual distance above it. On a phone, the safe area counts instead when it is taller.

### Patch Changes

- d598e06: `npx sveltier init` works for an app in a folder of a workspace, such as `web/` in a pnpm workspace. Run in the app's folder, it finds the repository root above it (the first folder with `.git` or `pnpm-workspace.yaml`, below the home folder):

  - the app's `AGENTS.md` says which folder its paths are relative to;
  - the root's `CLAUDE.md` imports it (`@web/AGENTS.md`);
  - the skill goes in the root's `.claude`, with its paths written from there (`web/node_modules/@sveltier/ui/…`).

  A package hoisted to the workspace root is found too. A skill that is already up to date is left as it is. The block's rules now say they give way to the app's own instructions, so agents keep a page's deliberate exceptions.

- 5552f26: Dialog, Sheet and CommandPalette: opened again while they are still closing, they take focus back inside. Before, focus stayed on the page, so a palette opened with its shortcut right after it closed showed its search box but typing went nowhere.

## 0.1.0-alpha.6

### Minor Changes

- edfe179: The package now carries its docs for coding agents, generated from its types for this very version:

  - `llms.txt`: setup, conventions and an index, linking the pages below.
  - `llms-full.txt`.
  - `docs/<group>/<page>.md`: one page per component and primitive, with an example and every prop.
  - `components.json`: the same props as JSON.

  New command: `npx sveltier init`. It writes a Sveltier section into the app's `AGENTS.md` that points at those files; later runs replace it in place. If the app has a `CLAUDE.md`, it imports `AGENTS.md` there too. If the app has a `.claude` folder, it installs the Sveltier skill.

- 2222246: Chip: a filter chip (`selected` set) is outlined while off and takes its `variant` (tonal unless you set one) while on, with its check. It no longer switches to a solid `flat` fill when selected, which made a row of active filters loud on dark themes. Tags without `selected` are unchanged.

### Patch Changes

- 502c1af: Every public props type and function now has an `@example` in its TSDoc, so editors and coding agents see how to use it straight from the declarations: Alert, Avatar, Badge, Button, ButtonGroup, Card, Chip, Divider, Icon, List, ListItem, ProgressLinear, ProgressCircular, SegmentedControl, Skeleton, Tabs, the shared props, `useTheme`, `useDisplay`, `useLocale`, `themeCss`, `themeScript`, the colour helpers and the focus, keyboard and motion primitives.

## 0.1.0-alpha.5

### Minor Changes

- e2cdfdb: Add Guilloche: the fine interlaced lines of a banknote or a cheque, as decoration that fills its box. `pattern` is a `rosette` or `waves`, `lines` sets how many, and the hairlines are drawn faint in the `color`. One curve is drawn once and reused for every line, so the page stays small.
- 1e9b2b6: Add Ledger, LedgerRow and Receipt: labels and their figures joined by a dotted leader, as a description list, with the total under a double rule (`total`). A LedgerRow's figure is an Amount and follows its `masked`; children take its place. A Receipt is a section named by its `title`, with a `subtitle`, the rows and a `footer`. A LedgerRow outside a list warns in development (SV4006).
- 406ab57: Add Odometer: a headline figure whose digits roll to the new value when it changes. It is formatted as an Amount, with `format` and `decimals`, follows Amount's `masked`, is read as text by screen readers, and changes at once under reduced motion.
- 01ef658: Add PinPad: a PIN or passcode entered on a keypad of its own, with dots that fill as digits go in and keys 1–9, 0 and Delete in the phone layout. The digits are never shown or read aloud; screen readers hear how many are in. `oncomplete` runs with the PIN, `error` shows a message and shakes the dots, `shuffle` randomises the digits, `extra` fills the key beside 0, `name` submits it with a form, and the keyboard's digits and Backspace work while focus is in the pad.
- ccd984c: Add SecureMask: a secret such as an account or card number shown in part, "•••• 4821". The hidden characters are never written to the page. `toggle` adds a reveal button, `hideAfter` hides it again, and `revealed` is bindable.
- f57ab41: Add Timeline: what happened to something, in time, as an ordered list of events with a marker, a title, a time written in the locale and a description. `color` colours an event's marker, `pending` marks one still to come, `relative` writes "3 hours ago", and the `item` snippet renders an event's content.

## 0.1.0-alpha.4

### Minor Changes

- 6cbf8bb: Add `wrap` to Button: a long label wraps onto more lines, the button grows from its height (one line stays as tall as other controls) and the label starts at the inline start.
- e722e36: Add a `dense` density, half a step of φ below `default` (×0.786), for data-heavy screens: a Table with `size="xs" density="dense"` has rows about 20px tall. Table rows now keep the height of their size and density; the cell padding gives way first.
- 494d5de: Add OtpInput: a one-time code shown one character per box, as one input with
  `autocomplete="one-time-code"`, so the code from a text message, a paste and typing all work.
  Characters outside its `type` are dropped, `oncomplete` runs when the last box is filled, and a
  code started but not finished is invalid.

## 0.1.0-alpha.3

### Minor Changes

- 6d9a2eb: Combobox: one value found by typing, as the APG combobox with list autocomplete. The list under the field keeps the items whose label or description contains every word typed, ignoring case and diacritics ("da nang" finds Đà Nẵng), and points at the first match, so a few letters and Enter choose. It takes the items of a Select, groups and the `option` snippet included. `filter` takes a function, or `false` with `bind:query` and `loading` to search a server. An Enter that confirms an input method's word never chooses. Leaving the field puts back the chosen label over what was typed, and an emptied field clears the value.
- 8df20a5: Add CommandPalette: a search box over the app's commands in a modal dialog, opened from anywhere with Ctrl+K (⌘K on Apple platforms) or from a trigger. Typing filters the commands by every word, ignoring case and diacritics, over their labels, descriptions and keywords; the arrows move, Enter runs the active command and Escape closes. Commands can carry their own fields, which `onselect` receives typed.
- 002e503: ContextMenu: the actions on an element, opened where it is right-clicked, or below it with Shift+F10 or the ContextMenu key. Spread the attributes of its `target` snippet onto the element, or onto every row of a list or a Table (through `rowAttributes`); `onopen` receives the element it opened on. The menu is a Menu's, with the same items and keys, kept inside the window, and named by `label`.
- b8c40e3: DateTimeField: a date and a time of day in one field, its value `YYYY-MM-DDTHH:mm`, local, as `<input type="datetime-local">` gives it. The date is typed or chosen in a calendar as in a DatePicker, the time typed or stepped as in a TimeField; the value is set once both are there, and one without the other asks for both. `min` and `max` bound the whole value; `isDateDisabled` and `firstDayOfWeek` apply to the date.
- 2f84eaa: Calendar, DatePicker and DateRangePicker, on one month grid. Values are ISO dates (`YYYY-MM-DD`), which no time zone moves across midnight. DatePicker reads a date typed in the reader's order, with any separators or none, or starting with a four-digit year as ISO does; a two-digit year is read when the field is left, so the value never passes through 2020 on the way to 2026. Leaving the field writes the date back in the locale's format, in Gregorian years and Latin digits whatever the locale, and a button opens a Calendar in a popover. DateRangePicker holds a start and an end (`bind:start`, `bind:end`), chosen in one calendar, and submits both under one name. All three take `min`, `max`, `isDateDisabled` (a market's weekends and holidays, say) and `firstDayOfWeek`, which defaults to the locale's. The grid follows the APG date picker: arrows by day and week, Home and End to the week's ends, Page keys by month and with Shift by year, every day named with its full date, and in a range every day selected. A date prop that is not `YYYY-MM-DD`, such as a timestamp, warns in development (SV5002).
- 9a1cd00: Amount and Delta, figures for people to read. Amount formats a number, a price, money or a percentage in the locale with tabular figures and a true minus sign: `decimals` fixes the digits, `format` takes Intl options (money without a currency uses the locale's), and the defaults keep the data where Intl would round it away (up to 8 decimals for a number, 2 for a percentage). A missing value shows a dash, `dimFraction` shows the fraction in the subtle colour, and `masked` shows "••••", for one subtree at once through `DefaultsProvider`. Delta shows a change: always signed, a rise in the theme's up colour and a fall in its down colour, with an optional `arrow`. Both take `flash`, which washes the figure in the up or down colour as the value moves.
- 3037c73: PriceInput and AmountInput, and steps that change with the value. NumberField's `step` takes bands, such as `[{ from: 0, step: 10 }, { from: 10000, step: 50 }]`: each value must be a multiple of its band's step, and the keys and buttons move onto the start of the next band and down into the one below. PriceInput is a NumberField stepped by its `tick`, fixed or in bands, showing the finest tick's decimals, with `min` at the smallest tick. AmountInput is a NumberField with buttons for shares of `max` (25%, 50%, 75%, 100% by default), rounded down to whole steps so they never ask for more than there is.
- d8d3929: Select: one value chosen from a list that opens under the field, as the APG select-only combobox. The field keeps focus while the arrows, Home, End and the Page keys move through the options, typing the start of a label goes to it, and Enter, Space, a click or Tab chooses. Items can be grouped (`group`), carry a `description`, be disabled, and be drawn your own way with the `option` and `selection` snippets, which receive the item with any extra properties. It takes the props, defaults and validation of the other fields, and `name` submits the value.
- acef399: Add `Stepper`: the steps of a task done in order, in a row or a column, with the current step marked for screen readers, done steps that take the user back, and steps flagged with an error.
- d804301: Table: items in rows and typed columns. A column's `key` is a property of the items, so a typo is a type error that lists the real ones; an `id` with a `value` computes a column, and a `cell` snippet renders content of its own. Columns sort from their header (`sort: true` or a comparator, `bind:sortBy`), numbers line up at the end in tabular figures, the header stays in view while the table scrolls, and a table that overflows its box becomes a region the keyboard can scroll. `itemKey` keeps rows across live updates, `rowAttributes` marks the current row with `aria-current`, and `empty` and `loading` cover the states without rows.
- 043b33a: TimeField: a time of day as `HH:mm` on the 24-hour clock, the value `<input type="time">` gives, so an app moving off the native input keeps its values. It reads `9:30`, `0930`, `21.30`, `9:30 pm` and the locale's own day periods, waits for whole minutes while the time is typed, reads hours alone when the field is left, and writes the time in the locale's format (`09:30 PM` in en-US, `21:30` in en-GB). `min`, `max` and `step` (minutes) are checked with messages. The input is a spinbutton: the arrows move by `step`, the page keys by an hour, Home and End to `min` and `max`. SV5002 now also warns about a time that is not `HH:mm`.
- 084304a: Add Tree: nested nodes to browse and select one of, with the keys of the tree view pattern, `bind:value` and `bind:expanded`, typed nodes for `onselect` and the `item` snippet.

### Patch Changes

- 19b2c24: A disabled Select, Combobox, NumberField, DatePicker, DateRangePicker, TimeField or DateTimeField no longer submits its value with the form, as a disabled native control does not. A read-only one still does.
- 33a608c: A Popover or Menu opened again while it is still closing now takes focus again, as it does when it first opens: the panel that comes back is the same one, and focus used to stay on the trigger.

## 0.1.0-alpha.2

### Minor Changes

- AppLayout, with AppBar, NavigationDrawer and Main: the frame of an app on a CSS grid, which the
  server renders as it stays. Below its breakpoint the drawer becomes a modal drawer, opened from
  a menu button in the bar, and `rail` narrows it to its icons. (#23)
- Container, Row and Col: a twelve-column grid, with spans per breakpoint. (#23)
- Breadcrumbs and Pagination. (#21)

### Patch Changes

- The README lists every part of the package. (#24)

## 0.1.0-alpha.1

### Minor Changes

- Dialog, Sheet, Popover, Menu and Tooltip, shown in the browser's top layer. (#15)
- Toasts with an undo action, from `useToast()`. (#17)
- Accordion, on the platform's `<details>` element. (#19)

### Patch Changes

- A container with the `plain` variant no longer turns off the hover and press washes of the
  controls inside it. (#18)

## 0.1.0-alpha.0

### Minor Changes

- The theme engine and five theme packs (Monolith, Heritage, Aurora, Maison and Milano), each in
  light and dark, rendered by the server without a flash of the wrong theme.
- `UIProvider`, defaults, display breakpoints and locale, and the shared props `variant`,
  `size`, `density`, `color` and `rounded`.
- Primitives for focus, layers, positioning, keyboard, motion and virtual lists.
- Components: Alert, Avatar, Badge, Button, ButtonGroup, Card, Chip, Divider, Icon, List,
  ProgressCircular, ProgressLinear, SegmentedControl, Skeleton and Tabs.
- Forms: Form, Field, TextField, Textarea, NumberField, NativeSelect, Checkbox, Switch,
  RadioGroup and Slider, validated by the HTML constraints first, then your rules.
- Errors and development warnings with stable `SVxxxx` codes that say what to do.
