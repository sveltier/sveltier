# @sveltier/ui API report

Written by the docs build from the declarations in `dist`. Do not edit it by hand: rebuild
(`pnpm build`) and commit it. A change here is a change to the public API.

## Values

- `Accordion`: `$$IsomorphicComponent`
- `Alert`: `Component<AlertProps, {}, "ref" | "open">`
- `Amount`: `Component<AmountProps, {}, "ref">`
- `AmountInput`: `Component<AmountInputProps, {}, "ref" | "value">`
- `anchored`: `({ anchor, side, align, offset, flip }: AnchoredOptions) => Attachment<HTMLElement>`
- `AppBar`: `Component<AppBarProps, {}, "ref">`
- `AppFooter`: `Component<AppFooterProps, {}, "ref">`
- `AppLayout`: `Component<AppLayoutProps, {}, "ref">`
- `aurora`: `{ 'aurora-light': ThemeDefinition; 'aurora-dark': ThemeDefinition; }`
- `auroraDark`: `ThemeDefinition`
- `auroraLight`: `ThemeDefinition`
- `Avatar`: `Component<AvatarProps, {}, "ref">`
- `Badge`: `Component<BadgeProps, {}, "ref">`
- `BottomNavigation`: `Component<BottomNavigationProps, {}, "ref">`
- `Breadcrumbs`: `Component<BreadcrumbsProps, {}, "ref">`
- `BREAKPOINTS`: `readonly ["xs", "sm", "md", "lg", "xl", "xxl"]`
- `Button`: `Component<ButtonProps, {}, "ref">`
- `ButtonGroup`: `Component<ButtonGroupProps, {}, "ref">`
- `Calendar`: `Component<CalendarProps, {}, "ref" | "value">`
- `Card`: `Component<CardProps, {}, "ref">`
- `Checkbox`: `Component<CheckboxProps, {}, "ref" | "checked" | "indeterminate">`
- `Chip`: `Component<ChipProps, {}, "ref" | "selected">`
- `CLOSE_REASONS`: `readonly ["escape", "outside", "focus", "action"]`
- `Col`: `Component<ColProps, {}, "ref">`
- `COLUMN_SPANS`: `readonly [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]`
- `combination`: `(event: KeyboardEvent, rtl?: boolean) => string`
- `Combobox`: `$$IsomorphicComponent`
- `CommandPalette`: `$$IsomorphicComponent`
- `Container`: `Component<ContainerProps, {}, "ref">`
- `ContextMenu`: `Component<ContextMenuProps, {}, "ref" | "open">`
- `contrast`: `(a: Oklch, b: Oklch) => number`
- `cubicBezier`: `(x1: number, y1: number, x2: number, y2: number) => (t: number) => number`
- `DatePicker`: `Component<DatePickerProps, {}, "ref" | "value">`
- `DateRangePicker`: `Component<DateRangePickerProps, {}, "ref" | "start" | "end">`
- `DateTimeField`: `Component<DateTimeFieldProps, {}, "ref" | "value">`
- `DefaultsProvider`: `Component<DefaultsProviderProps, {}, "">`
- `defineTheme`: `(input: ThemeInput, base: ThemeDefinition) => ThemeDefinition`
- `Delta`: `Component<DeltaProps, {}, "ref">`
- `DENSITIES`: `readonly ["dense", "compact", "default", "comfortable"]`
- `Dialog`: `Component<DialogProps, {}, "ref" | "open">`
- `dismissable`: `(options: DismissableOptions) => Attachment<HTMLElement>`
- `Divider`: `Component<DividerProps, {}, "ref">`
- `easing`: `(ease: string) => (t: number) => number`
- `ERROR_CODES`: `{ readonly SV1001: { readonly kind: "error"; readonly title: "The root ThemeProvider has no themes"; readonly cause: "The outermost `<ThemeProvider>`, which `<UIProvider>` renders, registers the themes an app can show. None were passed, so there is nothing to paint."; readonly fix: "Pass at least one theme pack: `themes={monolith}` from `'@sveltier/ui/themes/monolith'`, or several at once: `themes={{ ...monolith, ...maison }}`."; }; readonly SV1002: { readonly kind: "error"; readonly title: "Unknown theme"; readonly cause: "A theme was chosen by a name that is not registered: through the `theme` prop, `useTheme().set()`, or the `light`, `dark` or `fallback` options of `themeCss()`."; readonly fix: "Use a registered name, such as `\"monolith-light\"`, or `\"system\"` to follow the operating system. To offer another theme, register it in the `themes` of the root provider."; }; readonly SV1003: { readonly kind: "error"; readonly title: "Invalid colour or variable name"; readonly cause: "The colours and variables of a theme become CSS custom properties, so their names must be valid identifiers."; readonly fix: "Start the name with a letter and use only letters, digits, `-` and `_`, for example `brand` or `radius-card`."; }; readonly SV1004: { readonly kind: "error"; readonly title: "Unsafe theme value"; readonly cause: "Theme values are written into a `<style>` element. A value containing `<`, `>`, `{`, `}` or `;` could end the rule or the element early."; readonly fix: "Use a plain CSS value, such as `oklch(0.62 0.19 255)` or `8px`."; }; readonly SV1005: { readonly kind: "error"; readonly title: "Invalid theme name"; readonly cause: "Theme names are written into the `data-sv-theme` attribute and its CSS selectors."; readonly fix: "Start the name with a letter and use only letters, digits, `-` and `_`. `\"system\"` is reserved for following the operating system."; }; readonly SV1006: { readonly kind: "error"; readonly title: "Invalid nonce"; readonly cause: "The nonce is copied into the attributes of the theme's `<style>` and `<script>`, so it must be a plain base64 value."; readonly fix: "Pass the nonce of your Content Security Policy as it is, for example SvelteKit's `%sveltekit.nonce%`."; }; readonly SV1007: { readonly kind: "error"; readonly title: "useTheme() outside a ThemeProvider"; readonly cause: "`useTheme()` reads the theme from the component tree, and there is no `<UIProvider>` or `<ThemeProvider>` above the component that called it."; readonly fix: "Wrap the app in `<UIProvider>` in the root layout, and call `useTheme()` while a component inside it initialises."; }; readonly SV1008: { readonly kind: "warning"; readonly title: "Component rendered with no theme"; readonly cause: "The colours, type and spacing of every component come from the theme, which `<UIProvider>` puts on the page. A component with no provider above it, on a page with no theme stylesheet, renders unstyled, and toasts have nowhere to show. Nothing fails, so nothing else says so."; readonly fix: "Wrap the app in `<UIProvider themes={monolith}>` once, in the root layout: `src/routes/+layout.svelte`, or `App.svelte` with Vite alone. Import `UIProvider` from `'@sveltier/ui'` and `monolith` from `'@sveltier/ui/themes/monolith'`."; }; readonly SV2001: { readonly kind: "error"; readonly title: "Display thresholds out of order"; readonly cause: "Breakpoints are minimum widths, so each one must be wider than the one before it."; readonly fix: "Give widths that increase from `sm` to `xxl`, for example `{ sm: 600, md: 960, lg: 1280, xl: 1920, xxl: 2560 }`."; }; readonly SV2002: { readonly kind: "warning"; readonly title: "Invalid prop value"; readonly cause: "A prop that takes one of a fixed set of values got another one, for example `variant=\"primary\"` on a `Button`. Types catch this when the code is checked; the warning catches values that get past them, such as data from an API."; readonly fix: "Use one of the values the message lists. The type of the prop and the props table of the component list them too."; }; readonly SV3001: { readonly kind: "error"; readonly title: "Portal target not found"; readonly cause: "A Portal moves its content into its target, and no element matched the target selector when the Portal mounted."; readonly fix: "Render the target before the Portal, correct the selector, or pass the element itself."; }; readonly SV3002: { readonly kind: "error"; readonly title: "Invalid item size"; readonly cause: "`virtualList` places items by their sizes, so every size must be a positive number of pixels."; readonly fix: "Pass a positive number, or a function that returns one for every index. For items whose size is unknown, pass an estimate and measure them with `{@attach list.measure}`."; }; readonly SV3003: { readonly kind: "error"; readonly title: "Measured item without an index"; readonly cause: "`list.measure` reads the index of each measured element from its `data-index` attribute."; readonly fix: "Add `data-index={item.index}` to every element that has `{@attach list.measure}`."; }; readonly SV4001: { readonly kind: "error"; readonly title: "Closable chip that is also a button or a link"; readonly cause: "A closable chip contains a close button, and a button cannot be placed inside another button or a link."; readonly fix: "Keep the chip `closable` and put its action in a `Button` next to it, or remove `closable`."; }; readonly SV4002: { readonly kind: "warning"; readonly title: "Tooltip on a control without an accessible name"; readonly cause: "A tooltip describes the control it is on; it does not name it. A control with no text, `aria-label` or `aria-labelledby`, such as an icon-only button, is announced without a name."; readonly fix: "Give the control `aria-label`, as every icon-only button needs, or visible text. The tooltip can then say more than the name."; }; readonly SV4003: { readonly kind: "error"; readonly title: "useToast() outside a UIProvider"; readonly cause: "`useToast()` reads the toasts from the component tree, and there is no `<UIProvider>` or `<ToastProvider>` above the component that called it."; readonly fix: "Wrap the app in `<UIProvider>` in the root layout, or in `<ToastProvider>` when it uses `<ThemeProvider>` alone, and call `useToast()` while a component inside it initialises."; }; readonly SV4004: { readonly kind: "warning"; readonly title: "Layout part not directly inside AppLayout"; readonly cause: "`AppLayout` places `AppBar`, `NavigationDrawer`, `Main`, `AppFooter` and `BottomNavigation` on its grid by area, which works only for its own children. A part inside another element takes no area: it lands in a cell of its own, and the content can sit under the bar or beside an empty drawer."; readonly fix: "Write `AppBar`, `NavigationDrawer`, `Main`, `AppFooter` and `BottomNavigation` straight inside `AppLayout`, with no element around them. Put padding and wrappers inside `Main`."; }; readonly SV4005: { readonly kind: "warning"; readonly title: "Two entries of a list with the same key"; readonly cause: "A component tells the entries of a list prop apart by their keys, as a `Table` does its columns by `key` or `id`. Two entries with the same key are one to the component: a sort or an update meant for one reaches the other."; readonly fix: "Give every entry its own key. For two `Table` columns that show the same property, keep `key` on one and give the other an `id` with a `value` function."; }; readonly SV4006: { readonly kind: "warning"; readonly title: "A row of a description list outside one"; readonly cause: "A `LedgerRow` is a term and its description (`<dt>` and `<dd>`), which mean something only inside a description list (`<dl>`). Outside one, screen readers do not pair the label with its value."; readonly fix: "Put `LedgerRow`s inside a `Ledger` or a `Receipt`, which render the `<dl>`."; }; readonly SV4007: { readonly kind: "warning"; readonly title: "Tooltip's description replaced on its control"; readonly cause: "A tooltip describes its control through the `aria-describedby` in the attributes its `trigger` snippet receives. An `aria-describedby` written after those attributes, such as one pointing at a `Badge`'s text, replaces the tooltip's id instead of adding to it, so screen readers no longer read the tooltip."; readonly fix: "Join the ids, the tooltip's first: `aria-describedby={[attributes['aria-describedby'], 'inbox-label'].join(' ')}`."; }; readonly SV4008: { readonly kind: "warning"; readonly title: "A prop under its old name"; readonly cause: "A few props were renamed so that the same thing has the same name everywhere: the choices of a `Select` and a `Combobox` are `options`, as on `NativeSelect` and `RadioGroup`; an `Accordion` item has a `label`, as a tab does; a `Divider` takes `orientation`, as a `Stepper` does; and the rows of a `Table` whose detail shows are `expanded`, as the open nodes of a `Tree` are. A prop or a field under its old name is ignored."; readonly fix: "Use the new name the warning gives: `options` for `items` on `Select` and `Combobox`, `label` for `title` in `Accordion` items, `orientation=\"vertical\"` for `vertical` on `Divider`, `bind:expanded` for `bind:open` on `Table`. The types name it too, on the old name."; }; readonly SV4009: { readonly kind: "warning"; readonly title: "Menu radios that are not one choice of their group"; readonly cause: "Menu items with `radio` are one choice of several, and their group is the items between two headings or separators. A group that mixes radios with other items, or checks more than one radio, is not one choice: screen readers announce it as something other than what it shows."; readonly fix: "Put the radios under a heading of their own, or between separators, and check one of them, for example `checked: layout === value`. For settings that each turn on or off, leave out `radio` and keep `checked`."; }; readonly SV4010: { readonly kind: "warning"; readonly title: "A table that pins more than one column"; readonly cause: "A column with `pinned` stays at the start of the table's box while the others scroll across under it. Two pinned columns would stay at the same edge, one over the other, so a table pins one."; readonly fix: "Pin the column that names the rows, usually the one with `rowHeader`, and leave `pinned` out of the others."; }; readonly SV4011: { readonly kind: "warning"; readonly title: "A menu link that is checked, or a current item that is no link"; readonly cause: "A menu item with `href` is a link to another page. A link is not a setting that is on or off, nor one choice of a group, so `checked` and `radio` are left out on it. `current` marks the link to the page shown, so it is left out on an item without `href`."; readonly fix: "On links, replace `checked` and `radio` with `current: true` on the link to the page shown, such as `current: page.url.pathname === href`. For an item that is no link, use `checked` for a setting, or give it `href`."; }; readonly SV4012: { readonly kind: "warning"; readonly title: "A bar that hides on scroll but is not sticky"; readonly cause: "`hideOnScroll` slides a bar that stays in the window out of the way while the page is read on. A bar without `sticky` scrolls away with the page by itself, so there is nothing to hide and nothing happens. An `AppFooter` is not sticky unless it says so."; readonly fix: "Add `sticky` beside `hideOnScroll`, as in `<AppFooter sticky hideOnScroll=\"md\">`, or set both in the defaults: `defaults={{ AppFooter: { sticky: true, hideOnScroll: 'md' } }}`."; }; readonly SV4013: { readonly kind: "warning"; readonly title: "A table row that opens its detail and also goes somewhere"; readonly cause: "With `detail`, a press on a row opens its detail under it: the row's name is the button that does it. `rowHref` and `onrowclick` give the same press to a link or a callback, so a row cannot do both, and the detail wins."; readonly fix: "Keep `detail` and put the link or the action inside it, such as a `Button` with `href`, or leave out `detail` and show the item where `onrowclick` puts it."; }; readonly SV4014: { readonly kind: "warning"; readonly title: "A table with a detail but no itemKey"; readonly cause: "`expanded` holds the `itemKey` values of the open rows, so a row stays open while the items are replaced by fresh copies, as live data is, and while the table sorts. Without `itemKey`, a row is known by its item, and the detail closes when a copy replaces it."; readonly fix: "Give the table the property that tells items apart, such as `itemKey=\"id\"`, and keep that value in `expanded`."; }; readonly SV4015: { readonly kind: "warning"; readonly title: "A Badge used as a label"; readonly cause: "A `Badge` is a count or a dot on its content, such as the unread messages on an inbox icon; it shows `content` or `dot`. Text in it with neither, such as a status (\"Filled\", \"Open\"), shows as plain text with no badge, and reads as nothing more."; readonly fix: "For a status or a tag, use `<Chip size=\"sm\" variant=\"tonal\" color=\"success\">Filled</Chip>`. For a count, give the badge `content`, or `dot` for a mark without a number."; }; readonly SV5001: { readonly kind: "warning"; readonly title: "Field, dialog or table without an accessible name"; readonly cause: "Assistive technology announces a form control, a dialog or a table by its name, and this one has no label, title, caption, `aria-label` or `aria-labelledby`."; readonly fix: "Give a field a `label`, a dialog a `title` and a table a `caption`, or name it with `aria-label`, or with `aria-labelledby` when its name is visible elsewhere."; }; readonly SV5002: { readonly kind: "warning"; readonly title: "Date or time not in the form the components read"; readonly cause: "The date and time components take and give the strings the native inputs use, with no time zone: a date as `YYYY-MM-DD`, a time as `HH:mm`, both as `YYYY-MM-DDTHH:mm`. A `Date`, a timestamp such as `2026-10-26T09:30:00Z`, another order or a day that does not exist cannot be read: the calendar leaves it out and the field does not check against it."; readonly fix: "Pass `'2026-10-26'`, `'09:30'` or `'2026-10-26T09:30'`, or `null` for none. From a `Date`, use its own local parts: `[d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')` for the day, and the hours and minutes the same way. Its `toISOString()` is in UTC, which can be another day and hour."; }; }`
- `fade`: `(node: Element, options?: TransitionOptions) => TransitionConfig`
- `Field`: `Component<FieldProps, {}, "ref">`
- `FIELD_VARIANTS`: `readonly ["outlined", "tonal", "elevated", "text", "plain"]`
- `FileField`: `Component<FileFieldProps, {}, "ref" | "files">`
- `focusTrap`: `({ initialFocus, returnFocus }?: FocusTrapOptions) => Attachment<HTMLElement>`
- `Form`: `Component<FormProps, { validate: () => boolean; reset: () => void; resetValidation: () => void; }, "ref">`
- `grow`: `(node: Element, { from, ...options }?: GrowOptions) => (options?: { direction?: "in" | "out"; }) => TransitionConfig`
- `Guilloche`: `Component<GuillocheProps, {}, "ref">`
- `GUILLOCHE_PATTERNS`: `readonly ["rosette", "waves"]`
- `heritage`: `{ 'heritage-light': ThemeDefinition; 'heritage-dark': ThemeDefinition; }`
- `heritageDark`: `ThemeDefinition`
- `heritageLight`: `ThemeDefinition`
- `Icon`: `Component<IconProps, {}, "ref">`
- `inertOthers`: `() => Attachment<HTMLElement>`
- `INTENT_COLORS`: `readonly ["primary", "success", "warning", "error", "info", "up", "down"]`
- `isTabbable`: `(element: Element) => element is FocusableElement`
- `keymap`: `(map: Record<string, KeyHandler>) => Attachment<HTMLElement>`
- `Ledger`: `Component<LedgerProps, {}, "ref">`
- `LedgerRow`: `Component<LedgerRowProps, {}, "ref">`
- `List`: `Component<ListProps, {}, "ref">`
- `ListItem`: `Component<ListItemProps, {}, "ref">`
- `LocaleProvider`: `Component<LocaleProviderProps, {}, "">`
- `Main`: `Component<MainProps, {}, "ref">`
- `maison`: `{ 'maison-light': ThemeDefinition; 'maison-dark': ThemeDefinition; }`
- `maisonDark`: `ThemeDefinition`
- `maisonLight`: `ThemeDefinition`
- `Menu`: `Component<MenuProps, {}, "ref" | "open">`
- `MESSAGES`: `{ breadcrumb: string; close: string; loading: string; notifications: string; progress: string; required: string; tooShort: string; tooLong: string; typeEmail: string; typeUrl: string; patternMismatch: string; badInput: string; rangeUnderflow: string; rangeOverflow: string; stepMismatch: string; increase: string; decrease: string; chooseFile: string; chooseFiles: string; noFile: string; fileCount: string; clearFile: string; clearFiles: string; dropFile: string; dropFiles: string; fileType: string; pagination: string; previous: string; next: string; page: string; skipToContent: string; mainNavigation: string; navigation: string; noData: string; amountHidden: string; maskedEnding: string; maskedValue: string; reveal: string; pinDelete: string; pinProgress: string; pending: string; shareOfMax: string; noMatches: string; previousMonth: string; nextMonth: string; chooseDate: string; badDate: string; dateUnavailable: string; tooEarly: string; tooLate: string; badTime: string; timeStep: string; datePart: string; timePart: string; dateTimeIncomplete: string; rangeStart: string; rangeEnd: string; chooseDates: string; rangeOrder: string; stepCompleted: string; stepError: string; otpIncomplete: string; }`
- `milano`: `{ 'milano-light': ThemeDefinition; 'milano-dark': ThemeDefinition; }`
- `milanoDark`: `ThemeDefinition`
- `milanoLight`: `ThemeDefinition`
- `monolith`: `{ 'monolith-light': ThemeDefinition; 'monolith-dark': ThemeDefinition; }`
- `monolithDark`: `ThemeDefinition`
- `monolithLight`: `ThemeDefinition`
- `motion`: `(element: Element) => Motion`
- `move`: `(node: Element, { from, to }: { from: DOMRect; to: DOMRect; }, options?: TransitionOptions) => AnimationConfig`
- `NativeSelect`: `$$IsomorphicComponent`
- `NavigationDrawer`: `Component<NavigationDrawerProps, {}, "ref" | "open">`
- `NEUTRAL_COLORS`: `readonly ["background", "surface", "surface-raised", "border", "border-soft", "border-strong", "text", "text-muted", "text-subtle"]`
- `NumberField`: `Component<NumberFieldProps, {}, "ref" | "value">`
- `Odometer`: `Component<OdometerProps, {}, "ref">`
- `onColor`: `(background: string) => string | undefined`
- `ORIENTATIONS`: `readonly ["horizontal", "vertical"]`
- `OTP_TYPES`: `readonly ["numeric", "alphanumeric"]`
- `OtpInput`: `Component<OtpInputProps, {}, "ref" | "value">`
- `Pagination`: `Component<PaginationProps, {}, "ref" | "page">`
- `parseOklch`: `(value: string) => Oklch | undefined`
- `PinPad`: `Component<PinPadProps, {}, "ref" | "value">`
- `pop`: `(node: Element, { scale, ...options }?: TransitionOptions & { scale?: number; }) => TransitionConfig`
- `Popover`: `Component<PopoverProps, {}, "ref" | "open">`
- `Portal`: `Component<PortalProps, {}, "">`
- `PriceInput`: `Component<PriceInputProps, {}, "ref" | "value">`
- `ProgressCircular`: `Component<ProgressCircularProps, {}, "ref">`
- `ProgressLinear`: `Component<ProgressLinearProps, {}, "ref">`
- `RadioGroup`: `$$IsomorphicComponent`
- `Receipt`: `Component<ReceiptProps, {}, "ref">`
- `rise`: `(node: Element, { distance, ...options }?: TransitionOptions & { distance?: number; }) => TransitionConfig`
- `ROUNDED`: `readonly [true, false, "none", "sm", "md", "lg", "xl", "full"]`
- `rovingFocus`: `({ orientation, loop, items }?: RovingFocusOptions) => Attachment<HTMLElement>`
- `Row`: `Component<RowProps, {}, "ref">`
- `ROW_ALIGNS`: `readonly ["stretch", "start", "center", "end", "baseline"]`
- `ROW_JUSTIFIES`: `readonly ["stretch", "start", "center", "end"]`
- `scrollLock`: `() => Attachment`
- `SecureMask`: `Component<SecureMaskProps, {}, "ref" | "revealed">`
- `SegmentedControl`: `$$IsomorphicComponent`
- `Select`: `$$IsomorphicComponent`
- `sharedClasses`: `({ variant, density, size, color, rounded }: SharedClassProps, component?: string, variants?: readonly Variant[]) => string`
- `Sheet`: `Component<SheetProps, {}, "ref" | "open">`
- `SHEET_SIDES`: `readonly ["start", "end", "top", "bottom"]`
- `SIZES`: `readonly ["xs", "sm", "md", "lg", "xl"]`
- `Skeleton`: `Component<SkeletonProps, {}, "ref">`
- `Slider`: `Component<SliderProps, {}, "ref" | "value">`
- `SORT_DIRECTIONS`: `readonly ["ascending", "descending"]`
- `sortItems`: `<T>(items: readonly T[], columns: readonly TableColumn<T>[], sortBy: TableSort | undefined, locale?: string) => readonly T[]`
- `SPACES`: `readonly [0, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]`
- `Splitter`: `Component<SplitterProps, {}, "ref" | "value">`
- `spring`: `<T>(value: T, preset?: SpringPreset) => Spring<T>`
- `SPRINGS`: `{ readonly snappy: { readonly stiffness: 0.236; readonly damping: 0.764; }; readonly standard: { readonly stiffness: 0.146; readonly damping: 0.854; }; readonly gentle: { readonly stiffness: 0.09; readonly damping: 0.91; }; }`
- `Stepper`: `$$IsomorphicComponent`
- `Switch`: `Component<SwitchProps, {}, "ref" | "checked">`
- `tabbable`: `(container: ParentNode) => FocusableElement[]`
- `Table`: `$$IsomorphicComponent`
- `TABLE_ALIGNS`: `readonly ["start", "center", "end"]`
- `TABLE_COLUMN_STACKS`: `readonly ["primary", "secondary", "hidden"]`
- `TABLE_STACKS`: `readonly ["sm", "md", "lg"]`
- `Tabs`: `$$IsomorphicComponent`
- `TABS_MARKS`: `readonly ["underline", "background"]`
- `Textarea`: `Component<TextareaProps, {}, "ref" | "value">`
- `TextField`: `Component<TextFieldProps, {}, "ref" | "value">`
- `THEME_VARIABLES`: `readonly ["font-display", "font-ui", "font-data", "weight-display", "tracking-display", "label-size", "label-transform", "label-tracking", "button-transform", "button-tracking", "radius-sm", "radius-md", "radius-lg", "radius-xl", "radius-full", "surface-alpha", "surface-blur", "backdrop", "ornament", "bevel", "shadow", "ease", "duration-fast", "duration-normal", "duration-slow", "duration-slower", "duration-loop"]`
- `themeCss`: `({ themes, light, dark, fallback }: ThemeCssOptions) => string`
- `ThemeProvider`: `Component<ThemeProviderProps, {}, "theme" | "ref">`
- `themeScript`: `(storageKey: string, choices: string[]) => string`
- `TimeField`: `Component<TimeFieldProps, {}, "ref" | "value">`
- `Timeline`: `$$IsomorphicComponent`
- `ToastProvider`: `Component<ToastProviderProps, {}, "">`
- `Tooltip`: `Component<TooltipProps, {}, "ref" | "open">`
- `Tree`: `$$IsomorphicComponent`
- `typeahead`: `({ items, timeout, onmatch }?: TypeaheadOptions) => Attachment<HTMLElement>`
- `UIProvider`: `Component<UIProviderProps, {}, "theme">`
- `useDefaults`: `<T extends object>(name: string, builtins: T) => (local: Partial<T>) => T`
- `useDisplay`: `() => DisplayInstance`
- `useLocale`: `() => LocaleInstance`
- `useTheme`: `() => ThemeInstance`
- `useToast`: `() => ToastInstance`
- `VARIANTS`: `readonly ["elevated", "flat", "tonal", "outlined", "text", "plain"]`
- `virtualList`: `(options: () => VirtualListOptions) => VirtualList`
- `WEEKDAYS`: `readonly [0, 1, 2, 3, 4, 5, 6]`

## Type aliases

- `Alert`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<AlertProps>): void; }`
- `Align`: `'start' | 'center' | 'end'`
- `Amount`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<AmountProps>): void; }`
- `AmountInput`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<AmountInputProps>): void; }`
- `AppBar`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<AppBarProps>): void; }`
- `AppFooter`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<AppFooterProps>): void; }`
- `AppLayout`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<AppLayoutProps>): void; }`
- `Avatar`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<AvatarProps>): void; }`
- `Badge`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<BadgeProps>): void; }`
- `BottomNavigation`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<BottomNavigationProps>): void; }`
- `Breadcrumbs`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<BreadcrumbsProps>): void; }`
- `Breakpoint`: `'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'`
- `Button`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ButtonProps>): void; }`
- `ButtonGroup`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ButtonGroupProps>): void; }`
- `Calendar`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<CalendarProps>): void; }`
- `Card`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<CardProps>): void; }`
- `Checkbox`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<CheckboxProps>): void; }`
- `Chip`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ChipProps>): void; }`
- `CloseReason`: `'escape' | 'outside' | 'focus' | 'action'`
- `Col`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ColProps>): void; }`
- `Color`: `"primary" | "success" | "warning" | "error" | "info" | "up" | "down" | "on-primary" | "on-success" | "on-warning" | "on-error" | "on-info" | "on-up" | "on-down" | "neutral" | "on-neutral"`
- `ColumnSpan`: `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`
- `Container`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ContainerProps>): void; }`
- `ContextMenu`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ContextMenuProps>): void; }`
- `CustomColors`: `CustomColors`
- `DatePicker`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<DatePickerProps>): void; }`
- `DateRangePicker`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<DateRangePickerProps>): void; }`
- `DateTimeField`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<DateTimeFieldProps>): void; }`
- `DefaultsProvider`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<DefaultsProviderProps>): void; }`
- `Delta`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<DeltaProps>): void; }`
- `Density`: `'dense' | 'compact' | 'default' | 'comfortable'`
- `Dialog`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<DialogProps>): void; }`
- `DismissReason`: `'escape' | 'outside' | 'focus'`
- `DisplayThresholds`: `DisplayThresholds`
- `Divider`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<DividerProps>): void; }`
- `ErrorCode`: `"SV1001" | "SV1002" | "SV1003" | "SV1004" | "SV1005" | "SV1006" | "SV1007" | "SV1008" | "SV2001" | "SV2002" | "SV3001" | "SV3002" | "SV3003" | "SV4001" | "SV4002" | "SV4003" | "SV4004" | "SV4005" | "SV4006" | "SV4007" | "SV4008" | "SV4009" | "SV4010" | "SV4011" | "SV4012" | "SV4013" | "SV4014" | "SV4015" | "SV5001" | "SV5002"`
- `Field`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<FieldProps>): void; }`
- `FieldError`: `FieldError`
- `FieldVariant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'`
- `FileField`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<FileFieldProps>): void; }`
- `FocusableElement`: `FocusableElement`
- `GrowSource`: `GrowSource`
- `Guilloche`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<GuillocheProps>): void; }`
- `GuillochePattern`: `'rosette' | 'waves'`
- `Icon`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<IconProps>): void; }`
- `IntentColor`: `'primary' | 'success' | 'warning' | 'error' | 'info' | 'up' | 'down'`
- `KeyHandler`: `KeyHandler`
- `Ledger`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<LedgerProps>): void; }`
- `LedgerRow`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<LedgerRowProps>): void; }`
- `List`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ListProps>): void; }`
- `ListItem`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ListItemProps>): void; }`
- `LocaleProvider`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<LocaleProviderProps>): void; }`
- `Main`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<MainProps>): void; }`
- `Menu`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<MenuProps>): void; }`
- `MenuItem`: `MenuItem`
- `MessageKey`: `"breadcrumb" | "close" | "loading" | "notifications" | "progress" | "required" | "tooShort" | "tooLong" | "typeEmail" | "typeUrl" | "patternMismatch" | "badInput" | "rangeUnderflow" | "rangeOverflow" | "stepMismatch" | "increase" | "decrease" | "chooseFile" | "chooseFiles" | "noFile" | "fileCount" | "clearFile" | "clearFiles" | "dropFile" | "dropFiles" | "fileType" | "pagination" | "previous" | "next" | "page" | "skipToContent" | "mainNavigation" | "navigation" | "noData" | "amountHidden" | "maskedEnding" | "maskedValue" | "reveal" | "pinDelete" | "pinProgress" | "pending" | "shareOfMax" | "noMatches" | "previousMonth" | "nextMonth" | "chooseDate" | "badDate" | "dateUnavailable" | "tooEarly" | "tooLate" | "badTime" | "timeStep" | "datePart" | "timePart" | "dateTimeIncomplete" | "rangeStart" | "rangeEnd" | "chooseDates" | "rangeOrder" | "stepCompleted" | "stepError" | "otpIncomplete"`
- `Messages`: `Messages`
- `NavigationDrawer`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<NavigationDrawerProps>): void; }`
- `NeutralColor`: `'background' | 'surface' | 'surface-raised' | 'border' | 'border-soft' | 'border-strong' | 'text' | 'text-muted' | 'text-subtle'`
- `NumberField`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<NumberFieldProps>): void; }`
- `NumberStep`: `NumberStep`
- `Odometer`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<OdometerProps>): void; }`
- `Orientation`: `'horizontal' | 'vertical'`
- `OtpInput`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<OtpInputProps>): void; }`
- `OtpType`: `'numeric' | 'alphanumeric'`
- `Pagination`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<PaginationProps>): void; }`
- `PinPad`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<PinPadProps>): void; }`
- `Popover`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<PopoverProps>): void; }`
- `Portal`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<PortalProps>): void; }`
- `PriceInput`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<PriceInputProps>): void; }`
- `ProgressCircular`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ProgressCircularProps>): void; }`
- `ProgressLinear`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ProgressLinearProps>): void; }`
- `Receipt`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ReceiptProps>): void; }`
- `Rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`
- `Row`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<RowProps>): void; }`
- `RowAlign`: `'stretch' | 'start' | 'center' | 'end' | 'baseline'`
- `RowJustify`: `'stretch' | 'start' | 'center' | 'end'`
- `Rule`: `Rule<T>`
- `SecureMask`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<SecureMaskProps>): void; }`
- `Sheet`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<SheetProps>): void; }`
- `SheetSide`: `'start' | 'end' | 'top' | 'bottom'`
- `Side`: `'top' | 'bottom' | 'start' | 'end'`
- `Size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`
- `Skeleton`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<SkeletonProps>): void; }`
- `Slider`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<SliderProps>): void; }`
- `SortDirection`: `'ascending' | 'descending'`
- `Space`: `0 | 2 | 3 | 5 | 8 | 13 | 21 | 34 | 55 | 89 | 144`
- `Splitter`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<SplitterProps>): void; }`
- `SpringPreset`: `"snappy" | "standard" | "gentle"`
- `Switch`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<SwitchProps>): void; }`
- `TableAlign`: `'start' | 'center' | 'end'`
- `TableColumnStack`: `'primary' | 'secondary' | 'hidden'`
- `TableStack`: `'sm' | 'md' | 'lg'`
- `TabsMark`: `'underline' | 'background'`
- `Textarea`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<TextareaProps>): void; }`
- `TextField`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<TextFieldProps>): void; }`
- `TextFieldType`: `'text' | 'email' | 'password' | 'search' | 'tel' | 'url'`
- `ThemeChoice`: `ThemeChoice`
- `ThemeColors`: `ThemeColors`
- `ThemeProvider`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ThemeProviderProps>): void; }`
- `ThemeVariable`: `'font-display' | 'font-ui' | 'font-data' | 'weight-display' | 'tracking-display' | 'label-size' | 'label-transform' | 'label-tracking' | 'button-transform' | 'button-tracking' | 'radius-sm' | 'radius-md' | 'radius-lg' | 'radius-xl' | 'radius-full' | 'surface-alpha' | 'surface-blur' | 'backdrop' | 'ornament' | 'bevel' | 'shadow' | 'ease' | 'duration-fast' | 'duration-normal' | 'duration-slow' | 'duration-slower' | 'duration-loop'`
- `ThemeVariables`: `ThemeVariables`
- `TimeField`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<TimeFieldProps>): void; }`
- `ToastProvider`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<ToastProviderProps>): void; }`
- `Tooltip`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<TooltipProps>): void; }`
- `UIProvider`: `{ $on?(type: string, callback: (e: any) => void): () => void; $set?(props: Partial<UIProviderProps>): void; }`
- `ValidateOn`: `'blur' | 'input' | 'submit'`
- `Variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'`
- `VirtualKey`: `VirtualKey`
- `Weekday`: `0 | 1 | 2 | 3 | 4 | 5 | 6`

## Types

### Accordion

- `$$bindings`: `"ref" | "value"`

### AccordionDefaults

- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`

### AccordionItem

- `value` (required): `T`
- `label` (required): `string`
- `disabled`: `boolean`

### AccordionProps

- `items` (required): `readonly AccordionItem<T>[]`
- `panel` (required): `Snippet<[AccordionItem<T>]>`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `header`: `Snippet<[AccordionItem<T>]>`
- `multiple`: `false` = `false`
- `value`: `T | T[] | null`
- `onchange`: `((value: T | null) => void) | ((value: T[]) => void) | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### AlertDefaults

- `variant` (required): `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'tonal'`
- `color` (required): `Color` = `'info'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`

### AlertProps

- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'tonal'`
- `color`: `Color` = `'info'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `type`: `'info' | 'success' | 'warning' | 'error'`
- `title`: `string`
- `icon`: `boolean` = `true`
- `open`: `boolean` = `true`
- `closable`: `boolean` = `false`
- `closeLabel`: `string`
- `onclose`: `() => void`
- `prepend`: `Snippet`
- `actions`: `Snippet`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### AmountDefaults

- `dimFraction` (required): `boolean` = `false`
- `masked` (required): `boolean` = `false`
- `font` (required): `(typeof FIGURE_FONTS)[number]` = `'data'`

### AmountInputProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `value`: `number | null`
- `onchange`: `(value: number | null) => void`
- `min`: `number`
- `max`: `number`
- `step`: `NumberStep`
- `format`: `Intl.NumberFormatOptions` = `{ maximumFractionDigits: 20 }`
- `controls`: `boolean` = `true`
- `rules`: `readonly Rule<number>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `name`: `string`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`
- `shares`: `readonly number[]` = `[0.25, 0.5, 0.75, 1]`

### AmountProps

- `value` (required): `number | bigint | null | undefined`
- `dimFraction`: `boolean` = `false`
- `masked`: `boolean` = `false`
- `font`: `(typeof FIGURE_FONTS)[number]` = `'data'`
- `format`: `Intl.NumberFormatOptions`
- `decimals`: `number`
- `flash`: `boolean` = `false`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | null`

### AnchoredOptions

- `anchor` (required): `Element | null | undefined`
- `side`: `'top' | 'bottom' | 'start' | 'end'`
- `align`: `'start' | 'center' | 'end'`
- `offset`: `number`
- `flip`: `boolean`

### AppBarDefaults

- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `sticky` (required): `boolean` = `true`
- `hideOnScroll` (required): `boolean | Exclude<Breakpoint, 'xs'>` = `false`

### AppBarProps

- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `sticky`: `boolean` = `true`
- `hideOnScroll`: `boolean | Exclude<Breakpoint, 'xs'>` = `false`
- `prepend`: `Snippet`
- `title`: `string`
- `nav`: `Snippet`
- `children`: `Snippet`
- `actions`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLElement | null`

### AppFooterDefaults

- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `sticky` (required): `boolean` = `false`
- `hideOnScroll` (required): `boolean | Exclude<Breakpoint, 'xs'>` = `false`

### AppFooterProps

- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `sticky`: `boolean` = `false`
- `hideOnScroll`: `boolean | Exclude<Breakpoint, 'xs'>` = `false`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLElement | null`

### AppLayoutProps

- `fill`: `boolean | Breakpoint` = `false`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### AvatarDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `variant` (required): `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'tonal'`
- `color` (required): `Color` = `'neutral'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `'full'`

### AvatarProps

- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'tonal'`
- `color`: `Color` = `'neutral'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `'full'`
- `src`: `string`
- `alt`: `string`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | null`

### BadgeDefaults

- `color` (required): `Color` = `'primary'`
- `max` (required): `number` = `99`

### BadgeProps

- `color`: `Color` = `'primary'`
- `max`: `number` = `99`
- `content`: `number | string`
- `dot`: `boolean` = `false`
- `label`: `string`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | null`

### BottomNavigationDefaults

- `hideOnScroll` (required): `boolean | Exclude<Breakpoint, 'xs'>` = `false`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`

### BottomNavigationItem

- `label` (required): `string`
- `href` (required): `string`
- `icon` (required): `string | Component<any>`
- `current`: `boolean` = `false`

### BottomNavigationProps

- `items` (required): `readonly BottomNavigationItem[]`
- `hideOnScroll`: `boolean | Exclude<Breakpoint, 'xs'>` = `false`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `breakpoint`: `Exclude<Breakpoint, 'xs'>` = `'md'`
- `color`: `Color` = `'primary'`
- `class`: `ClassValue | null`
- `ref`: `HTMLElement | null`

### BreadcrumbsItem

- `label` (required): `string`
- `href`: `string`

### BreadcrumbsProps

- `items` (required): `readonly BreadcrumbsItem[]`
- `class`: `ClassValue | null`
- `ref`: `HTMLElement | null`

### ButtonDefaults

- `variant` (required): `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'flat'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color` (required): `Color` = `'primary'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `block` (required): `boolean` = `false`
- `disabled` (required): `boolean` = `false`

### ButtonGroupDefaults

- `variant` (required): `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'outlined'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color` (required): `Color` = `'primary'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`

### ButtonGroupProps

- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'outlined'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color`: `Color` = `'primary'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### ButtonProps

- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'flat'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color`: `Color` = `'primary'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `block`: `boolean` = `false`
- `disabled`: `boolean` = `false`
- `as`: `'button' | 'a'`
- `icon`: `boolean` = `false`
- `wrap`: `boolean` = `false`
- `flush`: `boolean` = `false`
- `loading`: `boolean` = `false`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLButtonElement | HTMLAnchorElement | null`

### CalendarProps

- `min`: `string`
- `max`: `string`
- `isDateDisabled`: `(date: string) => boolean`
- `firstDayOfWeek`: `0 | 1 | 2 | 3 | 4 | 5 | 6`
- `value`: `string | null`
- `onchange`: `(value: string) => void`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### CardDefaults

- `variant` (required): `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'elevated'`
- `color` (required): `Color` = `'neutral'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `level` (required): `1 | 2 | 3 | 4 | 5 | 6 | false` = `2`

### CardProps

- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'elevated'`
- `color`: `Color` = `'neutral'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `level`: `1 | 2 | 3 | 4 | 5 | 6 | false` = `2`
- `title`: `string`
- `subtitle`: `string`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `actions`: `Snippet`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### CheckboxDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `disabled` (required): `boolean` = `false`

### CheckboxProps

- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `disabled`: `boolean` = `false`
- `label`: `string | Snippet`
- `hint`: `string`
- `error`: `FieldError`
- `checked`: `boolean` = `false`
- `onchange`: `(checked: boolean) => void`
- `indeterminate`: `boolean` = `false`
- `value`: `string` = `'on'`
- `rules`: `readonly Rule<boolean>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### ChipDefaults

- `variant` (required): `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'tonal'`
- `offVariant` (required): `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'outlined'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'sm'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color` (required): `Color` = `'neutral'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### ChipProps

- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'tonal'`
- `offVariant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'outlined'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'sm'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color`: `Color` = `'neutral'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `selected`: `boolean`
- `hideCheck`: `boolean` = `false`
- `onchange`: `(selected: boolean) => void`
- `closable`: `boolean` = `false`
- `closeLabel`: `string`
- `onclose`: `() => void`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | HTMLButtonElement | HTMLAnchorElement | null`

### ColProps

- `cols`: `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12` = `12`
- `sm`: `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`
- `md`: `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`
- `lg`: `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`
- `xl`: `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`
- `xxl`: `1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### Combobox

- `$$bindings`: `"ref" | "value" | "query"`

### ComboboxDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### ComboboxProps

- `options` (required): `readonly I[]`
- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `value`: `T | null`
- `onchange`: `(value: T | null) => void | null`
- `query`: `string`
- `filter`: `false | ((item: I, query: string) => boolean)`
- `loading`: `boolean` = `false`
- `placeholder`: `string`
- `listHeight`: `string` = `'21rem'`
- `option`: `Snippet<[item: I]>`
- `rules`: `readonly Rule<T>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `name`: `string`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### CommandItem

- `label` (required): `string`
- `value`: `string`
- `description`: `string`
- `icon`: `string | Component<any>`
- `shortcut`: `string`
- `group`: `string`
- `keywords`: `readonly string[]`
- `disabled`: `boolean`

### CommandPalette

- `$$bindings`: `"ref" | "open" | "query"`

### CommandPaletteDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`

### CommandPaletteProps

- `label` (required): `string`
- `items` (required): `readonly I[]`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `onselect`: `(item: I) => void`
- `open`: `boolean` = `false`
- `shortcut`: `string | false` = `'Mod+K'`
- `trigger`: `Snippet<[TriggerAttributes]>`
- `query`: `string`
- `filter`: `false | ((item: I, query: string) => boolean)`
- `loading`: `boolean` = `false`
- `placeholder`: `string`
- `item`: `Snippet<[item: I]>`
- `onclose`: `(reason: CloseReason) => void`
- `class`: `ClassValue | null`
- `ref`: `HTMLDialogElement | null`

### ComponentDefaults

- `Toast` (required): `ToastDefaults`
- `Accordion` (required): `AccordionDefaults`
- `Alert` (required): `AlertDefaults`
- `Amount` (required): `AmountDefaults`
- `Field` (required): `FieldDefaults`
- `NumberField` (required): `NumberFieldDefaults`
- `AppBar` (required): `AppBarDefaults`
- `AppFooter` (required): `AppFooterDefaults`
- `BottomNavigation` (required): `BottomNavigationDefaults`
- `Avatar` (required): `AvatarDefaults`
- `Badge` (required): `BadgeDefaults`
- `Button` (required): `ButtonDefaults`
- `ButtonGroup` (required): `ButtonGroupDefaults`
- `Card` (required): `CardDefaults`
- `Checkbox` (required): `CheckboxDefaults`
- `Chip` (required): `ChipDefaults`
- `Combobox` (required): `ComboboxDefaults`
- `Sheet` (required): `SheetDefaults`
- `Dialog` (required): `DialogDefaults`
- `CommandPalette` (required): `CommandPaletteDefaults`
- `Menu` (required): `MenuDefaults`
- `ContextMenu` (required): `ContextMenuDefaults`
- `DatePicker` (required): `DatePickerDefaults`
- `DateRangePicker` (required): `DateRangePickerDefaults`
- `DateTimeField` (required): `DateTimeFieldDefaults`
- `Delta` (required): `DeltaDefaults`
- `FileField` (required): `FileFieldDefaults`
- `Container` (required): `ContainerDefaults`
- `Row` (required): `RowDefaults`
- `Guilloche` (required): `GuillocheDefaults`
- `Ledger` (required): `LedgerDefaults`
- `List` (required): `ListDefaults`
- `NativeSelect` (required): `NativeSelectDefaults`
- `OtpInput` (required): `OtpInputDefaults`
- `Pagination` (required): `PaginationDefaults`
- `Popover` (required): `PopoverDefaults`
- `PinPad` (required): `PinPadDefaults`
- `ProgressLinear` (required): `ProgressLinearDefaults`
- `ProgressCircular` (required): `ProgressCircularDefaults`
- `RadioGroup` (required): `RadioGroupDefaults`
- `Receipt` (required): `ReceiptDefaults`
- `Select` (required): `SelectDefaults`
- `SegmentedControl` (required): `SegmentedControlDefaults`
- `Slider` (required): `SliderDefaults`
- `Splitter` (required): `SplitterDefaults`
- `Stepper` (required): `StepperDefaults`
- `Switch` (required): `SwitchDefaults`
- `Table` (required): `TableDefaults`
- `Tabs` (required): `TabsDefaults`
- `Textarea` (required): `TextareaDefaults`
- `TextField` (required): `TextFieldDefaults`
- `TimeField` (required): `TimeFieldDefaults`
- `Timeline` (required): `TimelineDefaults`
- `Tooltip` (required): `TooltipDefaults`
- `Tree` (required): `TreeDefaults`

### ContainerDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'lg'`

### ContainerProps

- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'lg'`
- `fluid`: `boolean` = `false`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### ContextMenuDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`

### ContextMenuProps

- `label` (required): `string`
- `items` (required): `readonly MenuItem[]`
- `target` (required): `Snippet<[ContextMenuTargetAttributes]>`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `onselect`: `(item: MenuAction) => void`
- `onopen`: `(target: HTMLElement) => void`
- `open`: `boolean` = `false`
- `onclose`: `(reason: CloseReason) => void`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### ContextMenuTargetAttributes

- `oncontextmenu` (required): `(event: MouseEvent & { currentTarget: EventTarget & HTMLElement; }) => void`
- `onkeydown` (required): `(event: KeyboardEvent & { currentTarget: EventTarget & HTMLElement; }) => void`

### DateLimits

- `min`: `string`
- `max`: `string`
- `isDateDisabled`: `(date: string) => boolean`
- `firstDayOfWeek`: `0 | 1 | 2 | 3 | 4 | 5 | 6`

### DatePickerDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### DatePickerProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `min`: `string`
- `max`: `string`
- `isDateDisabled`: `(date: string) => boolean`
- `firstDayOfWeek`: `0 | 1 | 2 | 3 | 4 | 5 | 6`
- `value`: `string | null`
- `onchange`: `(value: string | null) => void`
- `placeholder`: `string`
- `rules`: `readonly Rule<string>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `name`: `string`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### DateRange

- `start` (required): `string | null`
- `end` (required): `string | null`

### DateRangePickerDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### DateRangePickerProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `min`: `string`
- `max`: `string`
- `isDateDisabled`: `(date: string) => boolean`
- `firstDayOfWeek`: `0 | 1 | 2 | 3 | 4 | 5 | 6`
- `start`: `string | null`
- `end`: `string | null`
- `onchange`: `(range: DateRange) => void`
- `rules`: `readonly Rule<{ start: string; end: string; }>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `name`: `string`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### DateTimeFieldDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### DateTimeFieldProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `value`: `string | null`
- `onchange`: `(value: string | null) => void`
- `min`: `string`
- `max`: `string`
- `isDateDisabled`: `(date: string) => boolean`
- `firstDayOfWeek`: `0 | 1 | 2 | 3 | 4 | 5 | 6`
- `step`: `number` = `1`
- `rules`: `readonly Rule<string>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `name`: `string`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### DefaultsConfig

- `global`: `GlobalDefaults`
- `Toast`: `ToastDefaults`
- `Accordion`: `AccordionDefaults`
- `Alert`: `AlertDefaults`
- `Amount`: `AmountDefaults`
- `Field`: `FieldDefaults`
- `NumberField`: `NumberFieldDefaults`
- `AppBar`: `AppBarDefaults`
- `AppFooter`: `AppFooterDefaults`
- `BottomNavigation`: `BottomNavigationDefaults`
- `Avatar`: `AvatarDefaults`
- `Badge`: `BadgeDefaults`
- `Button`: `ButtonDefaults`
- `ButtonGroup`: `ButtonGroupDefaults`
- `Card`: `CardDefaults`
- `Checkbox`: `CheckboxDefaults`
- `Chip`: `ChipDefaults`
- `Combobox`: `ComboboxDefaults`
- `Sheet`: `SheetDefaults`
- `Dialog`: `DialogDefaults`
- `CommandPalette`: `CommandPaletteDefaults`
- `Menu`: `MenuDefaults`
- `ContextMenu`: `ContextMenuDefaults`
- `DatePicker`: `DatePickerDefaults`
- `DateRangePicker`: `DateRangePickerDefaults`
- `DateTimeField`: `DateTimeFieldDefaults`
- `Delta`: `DeltaDefaults`
- `FileField`: `FileFieldDefaults`
- `Container`: `ContainerDefaults`
- `Row`: `RowDefaults`
- `Guilloche`: `GuillocheDefaults`
- `Ledger`: `LedgerDefaults`
- `List`: `ListDefaults`
- `NativeSelect`: `NativeSelectDefaults`
- `OtpInput`: `OtpInputDefaults`
- `Pagination`: `PaginationDefaults`
- `Popover`: `PopoverDefaults`
- `PinPad`: `PinPadDefaults`
- `ProgressLinear`: `ProgressLinearDefaults`
- `ProgressCircular`: `ProgressCircularDefaults`
- `RadioGroup`: `RadioGroupDefaults`
- `Receipt`: `ReceiptDefaults`
- `Select`: `SelectDefaults`
- `SegmentedControl`: `SegmentedControlDefaults`
- `Slider`: `SliderDefaults`
- `Splitter`: `SplitterDefaults`
- `Stepper`: `StepperDefaults`
- `Switch`: `SwitchDefaults`
- `Table`: `TableDefaults`
- `Tabs`: `TabsDefaults`
- `Textarea`: `TextareaDefaults`
- `TextField`: `TextFieldDefaults`
- `TimeField`: `TimeFieldDefaults`
- `Timeline`: `TimelineDefaults`
- `Tooltip`: `TooltipDefaults`
- `Tree`: `TreeDefaults`

### DefaultsProviderProps

- `defaults` (required): `DefaultsConfig`
- `children`: `Snippet`

### DeltaDefaults

- `arrow` (required): `boolean` = `false`

### DeltaProps

- `value` (required): `number | bigint | null | undefined`
- `arrow`: `boolean` = `false`
- `format`: `Intl.NumberFormatOptions`
- `decimals`: `number`
- `flash`: `boolean` = `false`
- `masked`: `boolean`
- `font`: `AmountDefaults['font']`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | null`

### DialogDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`

### DialogProps

- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `open`: `boolean` = `false`
- `title`: `string`
- `children`: `Snippet`
- `actions`: `Snippet<[{ close: () => void; }]>`
- `trigger`: `Snippet<[TriggerAttributes]>`
- `persistent`: `boolean` = `false`
- `closable`: `boolean` = `false`
- `closeLabel`: `string` = `'Close' (from the locale)`
- `onclose`: `(reason: CloseReason) => void`
- `fullscreen`: `boolean` = `false`
- `class`: `ClassValue | null`
- `ref`: `HTMLDialogElement | null`

### DismissableOptions

- `ondismiss` (required): `(reason: DismissReason) => void`
- `escape`: `boolean`
- `outside`: `boolean`
- `focusOutside`: `boolean`
- `inside`: `Elements | (() => Elements)`
- `transient`: `boolean`

### DisplayInstance

- `name` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'`
- `mobile` (required): `boolean`
- `thresholds` (required): `Readonly<DisplayThresholds>`

### DisplayOptions

- `thresholds`: `Partial<DisplayThresholds>`
- `mobileBreakpoint`: `Exclude<Breakpoint, 'xs'>`
- `ssrWidth`: `number`

### DividerProps

- `orientation`: `'horizontal' | 'vertical'` = `'horizontal'`
- `class`: `ClassValue | null`
- `ref`: `HTMLHRElement | null`

### ElementProps

- `class`: `ClassValue | null`
- `ref`: `NonNullable<Element> | null`

### ErrorEntry

- `kind` (required): `'error' | 'warning'`
- `title` (required): `string`
- `cause` (required): `string`
- `fix` (required): `string`

### FieldContentProps

- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`

### FieldControlAttributes

- `id` (required): `string`
- `class` (required): `string`
- `aria-describedby` (required): `string | undefined`
- `aria-invalid` (required): `true | undefined`
- `required` (required): `boolean`
- `disabled` (required): `boolean`
- `readonly` (required): `boolean`

### FieldDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### FieldProps

- `children` (required): `Snippet<[FieldControlAttributes]>`
- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `id`: `string | null`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### FileFieldDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### FileFieldProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `label`: `string`
- `hint`: `string`
- `files`: `File[]` = `[]`
- `onchange`: `(files: File[]) => void`
- `accept`: `string`
- `multiple`: `boolean` = `false`
- `drop`: `boolean` = `false`
- `rules`: `readonly Rule<File[]>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### FocusTrapOptions

- `initialFocus`: `FocusableElement | string | false`
- `returnFocus`: `boolean | FocusableElement | null`

### Form

- `validate` (required): `() => boolean`
- `reset` (required): `() => void`
- `resetValidation` (required): `() => void`

### FormProps

- `validateOn`: `'blur' | 'input' | 'submit'` = `'blur'`
- `disabled`: `boolean` = `false`
- `onsubmit`: `(event: SubmitEvent & { currentTarget: EventTarget & HTMLFormElement; }) => void`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLFormElement | null`

### GlobalDefaults

- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`
- `color`: `Color`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`
- `disabled`: `boolean`

### GrowOptions

- `from`: `() => GrowSource`
- `duration`: `number`
- `delay`: `number`

### GuillocheDefaults

- `color` (required): `Color` = `'primary'`

### GuillocheProps

- `color`: `Color` = `'primary'`
- `pattern`: `'rosette' | 'waves'` = `'rosette'`
- `lines`: `number` = `8`
- `class`: `ClassValue | null`
- `ref`: `SVGSVGElement | null`

### IconProps

- `path`: `string`
- `viewBox`: `string` = `'0 0 24 24'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`
- `color`: `Color`
- `label`: `string`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | null`

### LedgerDefaults

- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`

### LedgerProps

- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDListElement | null`

### LedgerRowProps

- `label` (required): `string`
- `value`: `number | bigint | null`
- `format`: `Intl.NumberFormatOptions`
- `decimals`: `number`
- `total`: `boolean` = `false`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### ListDefaults

- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color` (required): `Color` = `'primary'`
- `nav` (required): `boolean` = `false`

### ListItemProps

- `title`: `string`
- `subtitle`: `string`
- `href`: `string`
- `target`: `HTMLAnchorAttributes['target']`
- `rel`: `string`
- `onclick`: `(event: MouseEvent) => void`
- `active`: `boolean` = `false`
- `disabled`: `boolean` = `false`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `detail`: `Snippet`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLLIElement | null`

### ListProps

- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color`: `Color` = `'primary'`
- `nav`: `boolean` = `false`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLUListElement | null`

### LocaleInstance

- `locale` (required): `string`
- `currency` (required): `string`
- `timeZone` (required): `string | undefined`
- `t` (required): `(key: MessageKey, values?: Record<string, string | number>) => string`
- `formatNumber` (required): `(value: number | bigint, options?: Intl.NumberFormatOptions) => string`
- `formatCurrency` (required): `(value: number | bigint, currency?: string, options?: Intl.NumberFormatOptions) => string`
- `formatPercent` (required): `(value: number, options?: Intl.NumberFormatOptions) => string`
- `formatDate` (required): `(value: Date | number, options?: Intl.DateTimeFormatOptions) => string`
- `formatRelative` (required): `(value: Date | number, now?: Date | number) => string`

### LocaleOptions

- `locale`: `string`
- `currency`: `string`
- `timeZone`: `string`
- `messages`: `Partial<Messages>`

### LocaleProviderProps

- `children`: `Snippet`
- `locale`: `string`
- `currency`: `string`
- `timeZone`: `string`
- `messages`: `Partial<Messages>`

### MainProps

- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLElement | null`

### MenuAction

- `label` (required): `string`
- `value`: `string`
- `icon`: `string | Component<any>`
- `shortcut`: `string`
- `disabled`: `boolean`
- `danger`: `boolean`
- `checked`: `boolean`
- `radio`: `boolean`
- `href`: `string`
- `target`: `string`
- `rel`: `string`
- `current`: `boolean` = `false`

### MenuDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`

### MenuHeading

- `heading` (required): `string`

### MenuProps

- `items` (required): `readonly MenuItem[]`
- `trigger` (required): `Snippet<[TriggerAttributes]>`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `onselect`: `(item: MenuAction) => void`
- `open`: `boolean` = `false`
- `side`: `'top' | 'bottom' | 'start' | 'end'` = `'bottom'`
- `align`: `'start' | 'center' | 'end'` = `'start'`
- `onclose`: `(reason: CloseReason) => void`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### MenuSeparator

- `separator` (required): `true`

### Motion

- `fast` (required): `number`
- `normal` (required): `number`
- `slow` (required): `number`
- `slower` (required): `number`
- `loop` (required): `number`
- `ease` (required): `string`

### NativeSelect

- `$$bindings`: `"ref" | "value"`

### NativeSelectDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### NativeSelectOption

- `value` (required): `T`
- `label` (required): `string`
- `disabled`: `boolean`

### NativeSelectProps

- `options` (required): `readonly NativeSelectOption<T>[]`
- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `label`: `string`
- `hint`: `string`
- `value`: `T | null`
- `onchange`: `(value: T | null) => void | null`
- `placeholder`: `string`
- `rules`: `readonly Rule<T>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLSelectElement | null`

### NavigationDrawerProps

- `open`: `boolean` = `false`
- `rail`: `boolean` = `false`
- `modal`: `boolean` = `false`
- `breakpoint`: `'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'` = `'md'`
- `onclose`: `(reason: CloseReason) => void`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLElement | null`

### NumberFieldDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### NumberFieldProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `value`: `number | null`
- `onchange`: `(value: number | null) => void`
- `min`: `number`
- `max`: `number`
- `step`: `NumberStep`
- `format`: `Intl.NumberFormatOptions` = `{ maximumFractionDigits: 20 }`
- `controls`: `boolean` = `true`
- `rules`: `readonly Rule<number>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `name`: `string`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### OdometerProps

- `value` (required): `number | bigint | null | undefined`
- `format`: `Intl.NumberFormatOptions`
- `decimals`: `number`
- `masked`: `boolean`
- `font`: `AmountDefaults['font']`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | null`

### Oklch

- `l` (required): `number`
- `c` (required): `number`
- `h` (required): `number`
- `alpha` (required): `number`

### OtpInputDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### OtpInputProps

- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `value`: `string`
- `onchange`: `(value: string) => void`
- `length`: `number` = `6`
- `type`: `'numeric' | 'alphanumeric'` = `'numeric'`
- `oncomplete`: `(value: string) => void`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `rules`: `readonly Rule<string>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### PaginationDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'sm'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `siblings` (required): `number` = `1`
- `boundaries` (required): `number` = `1`

### PaginationProps

- `count` (required): `number`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'sm'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `siblings`: `number` = `1`
- `boundaries`: `number` = `1`
- `page`: `number` = `1`
- `href`: `(page: number) => string`
- `onchange`: `(page: number) => void`
- `class`: `ClassValue | null`
- `ref`: `HTMLElement | null`

### PinPadDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `disabled` (required): `boolean` = `false`

### PinPadProps

- `label` (required): `string`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `disabled`: `boolean` = `false`
- `value`: `string`
- `length`: `number` = `6`
- `oncomplete`: `(value: string) => void`
- `error`: `FieldError`
- `name`: `string`
- `shuffle`: `boolean` = `false`
- `extra`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### PopoverDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`

### PopoverProps

- `trigger` (required): `Snippet<[TriggerAttributes]>`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `open`: `boolean` = `false`
- `title`: `string`
- `children`: `Snippet`
- `actions`: `Snippet<[{ close: () => void; }]>`
- `side`: `'top' | 'bottom' | 'start' | 'end'` = `'bottom'`
- `align`: `'start' | 'center' | 'end'` = `'start'`
- `offset`: `number` = `8`
- `persistent`: `boolean` = `false`
- `onclose`: `(reason: CloseReason) => void`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### PortalProps

- `children` (required): `Snippet`
- `target`: `HTMLElement | string`

### PriceInputProps

- `tick` (required): `NumberStep`
- `ref`: `HTMLInputElement | null`
- `error`: `FieldError`
- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `color`: `Color` = `'primary'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `class`: `ClassValue | null`
- `disabled`: `boolean` = `false`
- `required`: `boolean` = `false`
- `style`: `string | null`
- `onchange`: `(value: number | null) => void`
- `value`: `number | null`
- `prepend`: `Snippet`
- `format`: `Intl.NumberFormatOptions` = `{ maximumFractionDigits: 20 }`
- `max`: `number`
- `min`: `number`
- `name`: `string`
- `readonly`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `append`: `Snippet`
- `controls`: `boolean` = `true`
- `rules`: `readonly Rule<number>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`

### ProgressCircularDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`

### ProgressCircularProps

- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `value`: `number`
- `indeterminate`: `boolean` = `false`
- `label`: `string`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### ProgressLinearDefaults

- `color` (required): `Color` = `'primary'`

### ProgressLinearProps

- `color`: `Color` = `'primary'`
- `value`: `number`
- `indeterminate`: `boolean` = `false`
- `label`: `string`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### RadioGroup

- `$$bindings`: `"ref" | "value"`

### RadioGroupDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `disabled` (required): `boolean` = `false`

### RadioGroupOption

- `value` (required): `T`
- `label` (required): `string`
- `hint`: `string`
- `disabled`: `boolean`

### RadioGroupProps

- `options` (required): `readonly RadioGroupOption<T>[]`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `disabled`: `boolean` = `false`
- `value`: `T | null`
- `onchange`: `(value: T) => void`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `rules`: `readonly Rule<T>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `inline`: `boolean` = `false`
- `append`: `Snippet<[option: RadioGroupOption<T>]>`
- `name`: `string`
- `class`: `ClassValue | null`
- `ref`: `HTMLFieldSetElement | null`

### ReceiptDefaults

- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`

### ReceiptProps

- `title` (required): `string`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `subtitle`: `string`
- `level`: `1 | 2 | 3 | 4 | 5 | 6`
- `children`: `Snippet`
- `footer`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLElement | null`

### RovingFocusOptions

- `orientation`: `'horizontal' | 'vertical' | 'both'`
- `loop`: `boolean`
- `items`: `string`

### RowDefaults

- `gap` (required): `0 | 2 | 3 | 5 | 8 | 13 | 21 | 34 | 55 | 89 | 144` = `21`

### RowProps

- `gap`: `0 | 2 | 3 | 5 | 8 | 13 | 21 | 34 | 55 | 89 | 144` = `21`
- `align`: `'stretch' | 'start' | 'center' | 'end' | 'baseline'` = `'stretch'`
- `justify`: `'stretch' | 'start' | 'center' | 'end'` = `'stretch'`
- `children`: `Snippet`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### ScrollToIndexOptions

- `align`: `'auto' | 'start' | 'center' | 'end'`

### SecureMaskProps

- `value` (required): `string`
- `label` (required): `string`
- `visible`: `number` = `4`
- `revealed`: `boolean` = `false`
- `toggle`: `boolean` = `false`
- `hideAfter`: `number`
- `color`: `Color` = `'primary'`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | null`

### SegmentedControl

- `$$bindings`: `"ref" | "value"`

### SegmentedControlDefaults

- `variant` (required): `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'elevated'`
- `color` (required): `Color` = `'neutral'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`

### SegmentedControlOption

- `value` (required): `T`
- `label` (required): `string`
- `disabled`: `boolean`
- `tooltip`: `string`
- `attributes`: `Omit<HTMLButtonAttributes, 'type' | 'role' | 'disabled' | 'aria-checked' | 'onclick' | 'onfocus' | 'children'>`

### SegmentedControlProps

- `options` (required): `readonly SegmentedControlOption<T>[]`
- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'` = `'elevated'`
- `color`: `Color` = `'neutral'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `label`: `string`
- `hint`: `string`
- `style`: `string | null`
- `value`: `T`
- `onchange`: `(value: T) => void`
- `activation`: `'automatic' | 'manual'` = `'automatic'`
- `disabled`: `boolean` = `false`
- `wrap`: `boolean` = `false`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### Select

- `$$bindings`: `"ref" | "value"`

### SelectDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### SelectItem

- `value` (required): `T`
- `label` (required): `string`
- `description`: `string`
- `disabled`: `boolean`
- `group`: `string`

### SelectOption

- `value` (required): `T`
- `label` (required): `string`
- `description`: `string`
- `disabled`: `boolean`
- `group`: `string`

### SelectProps

- `options` (required): `readonly I[]`
- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `value`: `T | null`
- `onchange`: `(value: T) => void`
- `placeholder`: `string`
- `listHeight`: `string` = `'21rem'`
- `option`: `Snippet<[item: I]>`
- `selection`: `Snippet<[item: I]>`
- `rules`: `readonly Rule<T>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `name`: `string`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### SharedClassProps

- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`
- `color`: `Color`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`

### SharedProps

- `variant`: `'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`
- `color`: `Color`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`
- `disabled`: `boolean`
- `loading`: `boolean`

### SheetDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'sm'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`

### SheetProps

- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'sm'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `open`: `boolean` = `false`
- `title`: `string`
- `children`: `Snippet`
- `actions`: `Snippet<[{ close: () => void; }]>`
- `trigger`: `Snippet<[TriggerAttributes]>`
- `persistent`: `boolean` = `false`
- `closable`: `boolean` = `false`
- `closeLabel`: `string` = `'Close' (from the locale)`
- `onclose`: `(reason: CloseReason) => void`
- `side`: `'start' | 'end' | 'top' | 'bottom'` = `'end'`
- `class`: `ClassValue | null`
- `ref`: `HTMLDialogElement | null`

### SkeletonProps

- `type`: `'text' | 'rect' | 'circle'` = `'text'`
- `lines`: `number` = `1`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `class`: `ClassValue | null`
- `ref`: `HTMLSpanElement | null`

### SliderDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `disabled` (required): `boolean` = `false`

### SliderProps

- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `disabled`: `boolean` = `false`
- `value`: `number` = `min`
- `onchange`: `(value: number) => void`
- `min`: `number` = `0`
- `max`: `number` = `100`
- `step`: `number` = `1`
- `ticks`: `boolean | readonly number[] | readonly SliderTick[]`
- `format`: `(value: number) => string`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `rules`: `readonly Rule<number>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### SliderTick

- `value` (required): `number`
- `label` (required): `string`

### SplitterDefaults

- `color` (required): `Color` = `'primary'`
- `disabled` (required): `boolean` = `false`

### SplitterProps

- `label` (required): `string`
- `max` (required): `number`
- `color`: `Color` = `'primary'`
- `disabled`: `boolean` = `false`
- `value`: `number` = `min`
- `onchange`: `(value: number) => void`
- `min`: `number` = `0`
- `step`: `number` = `13`
- `orientation`: `'horizontal' | 'vertical'` = `'vertical'`
- `reverse`: `boolean` = `false`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### StepBand

- `from` (required): `number`
- `step` (required): `number`

### Stepper

- `$$bindings`: `"ref" | "value"`

### StepperDefaults

- `color` (required): `Color` = `'primary'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `orientation` (required): `'horizontal' | 'vertical'` = `'horizontal'`

### StepperItem

- `value` (required): `T`
- `label` (required): `string`
- `description`: `string`
- `error`: `boolean`
- `disabled`: `boolean`

### StepperProps

- `items` (required): `readonly StepperItem<T>[]`
- `color`: `Color` = `'primary'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `orientation`: `'horizontal' | 'vertical'` = `'horizontal'`
- `value`: `T`
- `onchange`: `(value: T) => void`
- `linear`: `boolean` = `true`
- `class`: `ClassValue | null`
- `ref`: `HTMLOListElement | null`

### SwitchDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `disabled` (required): `boolean` = `false`

### SwitchProps

- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `disabled`: `boolean` = `false`
- `label`: `string | Snippet`
- `hint`: `string`
- `error`: `FieldError`
- `checked`: `boolean` = `false`
- `onchange`: `(checked: boolean) => void`
- `value`: `string` = `'on'`
- `rules`: `readonly Rule<boolean>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### Table

- `$$bindings`: `"ref" | "sortBy" | "expanded"`

### TableColumn

- `label` (required): `string`
- `hideLabel`: `boolean`
- `align`: `'start' | 'center' | 'end'`
- `width`: `string`
- `wrap`: `boolean`
- `rowHeader`: `boolean`
- `pinned`: `boolean`
- `stack`: `'primary' | 'secondary' | 'hidden'`
- `sort`: `boolean | ((a: T, b: T) => number)`
- `cell`: `Snippet<[item: T, column: TableColumn<T>]> | (Snippet<[item: T, column: TableColumn<T>]> & Snippet<[item: T, column: TableColumn<T>]>)`
- `key`: `keyof T & string`
- `id`: `never`
- `value`: `never`
- `format`: `((value: NonNullable<T[keyof T & string]>, item: T) => string) | ((value: any, item: T) => string)`

### TableColumnBase

- `label` (required): `string`
- `hideLabel`: `boolean`
- `align`: `'start' | 'center' | 'end'`
- `width`: `string`
- `wrap`: `boolean`
- `rowHeader`: `boolean`
- `pinned`: `boolean`
- `stack`: `'primary' | 'secondary' | 'hidden'`
- `sort`: `boolean | ((a: T, b: T) => number)`
- `cell`: `Snippet<[item: T, column: TableColumn<T>]>`

### TableDefaults

- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `hover` (required): `boolean` = `false`

### TableKeyColumn

- `label` (required): `string`
- `key` (required): `keyof T & string`
- `hideLabel`: `boolean`
- `align`: `'start' | 'center' | 'end'`
- `width`: `string`
- `wrap`: `boolean`
- `rowHeader`: `boolean`
- `pinned`: `boolean`
- `stack`: `'primary' | 'secondary' | 'hidden'`
- `sort`: `boolean | ((a: T, b: T) => number)`
- `cell`: `Snippet<[item: T, column: TableColumn<T>]>`
- `id`: `never`
- `value`: `never`
- `format`: `(value: NonNullable<T[keyof T & string]>, item: T) => string`

### TableProps

- `items` (required): `readonly T[]`
- `columns` (required): `readonly TableColumn<T>[]`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `hover`: `boolean` = `false`
- `itemKey`: `K`
- `sortBy`: `TableSort`
- `onsort`: `(sortBy: TableSort | undefined) => void`
- `stack`: `'sm' | 'md' | 'lg'`
- `caption`: `string`
- `loading`: `boolean` = `false`
- `empty`: `Snippet`
- `rowAttributes`: `(item: T) => HTMLAttributes<HTMLTableRowElement>`
- `rowHref`: `(item: T) => string | undefined`
- `onrowclick`: `(item: T) => void`
- `detail`: `Snippet<[item: T, close: () => void]>`
- `expanded`: `T[K][] | NonNullable<T[K]> | null` = `null`
- `multiple`: `boolean` = `false`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### TableSort

- `column` (required): `string`
- `direction` (required): `'ascending' | 'descending'`

### TableValueColumn

- `label` (required): `string`
- `id` (required): `string`
- `hideLabel`: `boolean`
- `align`: `'start' | 'center' | 'end'`
- `width`: `string`
- `wrap`: `boolean`
- `rowHeader`: `boolean`
- `pinned`: `boolean`
- `stack`: `'primary' | 'secondary' | 'hidden'`
- `sort`: `boolean | ((a: T, b: T) => number)`
- `cell`: `Snippet<[item: T, column: TableColumn<T>]> | (Snippet<[item: T, column: TableColumn<T>]> & Snippet<[item: T, column: TableColumn<T>]>)`
- `key`: `never`
- `value`: `(item: T) => unknown`
- `format`: `(value: any, item: T) => string`

### Tabs

- `$$bindings`: `"ref" | "value"`

### TabsDefaults

- `color` (required): `Color` = `'primary'`
- `mark` (required): `'underline' | 'background'` = `'underline'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `grow` (required): `boolean` = `false`

### TabsItem

- `value` (required): `T`
- `label` (required): `string`
- `disabled`: `boolean`
- `href`: `string`

### TabsProps

- `items` (required): `readonly TabsItem<T>[]`
- `color`: `Color` = `'primary'`
- `mark`: `'underline' | 'background'` = `'underline'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `grow`: `boolean` = `false`
- `value`: `T`
- `onchange`: `(value: T) => void`
- `activation`: `'automatic' | 'manual'` = `'automatic'`
- `panel`: `Snippet<[TabsItem<T>]>`
- `fill`: `boolean` = `false`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### TextareaDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### TextareaProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `value`: `string`
- `onchange`: `(value: string) => void`
- `rows`: `number` = `3`
- `autoGrow`: `boolean` = `false`
- `maxRows`: `number`
- `rules`: `readonly Rule<string>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLTextAreaElement | null`

### TextFieldDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### TextFieldProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `value`: `string`
- `onchange`: `(value: string) => void`
- `type`: `'text' | 'email' | 'password' | 'search' | 'tel' | 'url'` = `'text'`
- `rules`: `readonly Rule<string>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### ThemeCssOptions

- `themes` (required): `Record<string, ThemeDefinition>`
- `light` (required): `string`
- `dark` (required): `string`
- `fallback` (required): `ThemeChoice`

### ThemeDefinition

- `dark` (required): `boolean`
- `colors` (required): `ThemeColors`
- `variables` (required): `ThemeVariables & Record<string, string | number>`

### ThemeInput

- `dark`: `boolean`
- `colors`: `Partial<ThemeColors>`
- `variables`: `Partial<ThemeVariables> & Record<string, string | number>`

### ThemeInstance

- `choice` (required): `ThemeChoice`
- `name` (required): `string`
- `current` (required): `ThemeDefinition`
- `isDark` (required): `boolean`
- `themes` (required): `Readonly<Record<string, ThemeDefinition>>`
- `light` (required): `string`
- `dark` (required): `string`
- `set` (required): `(choice: ThemeChoice) => void`
- `toggle` (required): `() => void`

### ThemeProviderProps

- `theme`: `ThemeChoice`
- `themes`: `Record<string, ThemeDefinition>`
- `light`: `string`
- `dark`: `string`
- `storageKey`: `string | false`
- `nonce`: `string`
- `withBackground`: `boolean`
- `ref`: `HTMLDivElement | null`
- `children`: `Snippet`

### TimeFieldDefaults

- `variant` (required): `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color` (required): `Color` = `'primary'`
- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled` (required): `boolean` = `false`

### TimeFieldProps

- `variant`: `'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'` = `'outlined'`
- `color`: `Color` = `'primary'`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded`: `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `disabled`: `boolean` = `false`
- `label`: `string`
- `hint`: `string`
- `error`: `FieldError`
- `prepend`: `Snippet`
- `append`: `Snippet`
- `value`: `string | null`
- `onchange`: `(value: string | null) => void`
- `min`: `string`
- `max`: `string`
- `step`: `number` = `1`
- `placeholder`: `string`
- `rules`: `readonly Rule<string>[]`
- `validateOn`: `'blur' | 'input' | 'submit'`
- `required`: `boolean` = `false`
- `readonly`: `boolean` = `false`
- `name`: `string`
- `style`: `string | null`
- `class`: `ClassValue | null`
- `ref`: `HTMLInputElement | null`

### Timeline

- `$$bindings`: `"ref"`

### TimelineDefaults

- `color` (required): `Color` = `'neutral'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`

### TimelineItem

- `title` (required): `string`
- `time`: `Date | number | string`
- `description`: `string`
- `color`: `Color`
- `pending`: `boolean`
- `id`: `string | number`

### TimelineProps

- `items` (required): `readonly T[]`
- `color`: `Color` = `'neutral'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `timeFormat`: `Intl.DateTimeFormatOptions` = `{ dateStyle: 'medium', timeStyle: 'short' }`
- `relative`: `boolean` = `false`
- `item`: `Snippet<[item: T]>`
- `class`: `ClassValue | null`
- `ref`: `HTMLOListElement | null`

### ToastAction

- `label` (required): `string`
- `onclick` (required): `() => void`

### ToastDefaults

- `color` (required): `Color` = `'neutral'`
- `duration` (required): `number` = `6000`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `rounded` (required): `boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'` = `true`
- `inset` (required): `number` = `0`

### ToastInstance

- `show` (required): `(message: string, options?: ToastOptions) => string`
- `dismiss` (required): `(id: string) => void`

### ToastOptions

- `action`: `ToastAction`
- `color`: `Color`
- `duration`: `number`

### ToastProviderProps

- `children`: `Snippet`

### TooltipDefaults

- `side` (required): `'top' | 'bottom' | 'start' | 'end'` = `'top'`
- `align` (required): `'start' | 'center' | 'end'` = `'center'`
- `delay` (required): `number` = `377`

### TooltipProps

- `text` (required): `string`
- `trigger` (required): `Snippet<[TriggerAttributes]>`
- `side`: `'top' | 'bottom' | 'start' | 'end'` = `'top'`
- `align`: `'start' | 'center' | 'end'` = `'center'`
- `delay`: `number` = `377`
- `open`: `boolean` = `false`
- `class`: `ClassValue | null`
- `ref`: `HTMLDivElement | null`

### TransitionOptions

- `duration`: `number`
- `delay`: `number`

### Tree

- `$$bindings`: `"ref" | "value" | "expanded"`

### TreeDefaults

- `size` (required): `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density` (required): `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color` (required): `Color` = `'primary'`

### TreeItem

- `value` (required): `string`
- `label` (required): `string`
- `icon`: `string | Component<any>`
- `children`: `readonly TreeItem[]`
- `disabled`: `boolean`

### TreeProps

- `items` (required): `readonly I[]`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` = `'md'`
- `density`: `'dense' | 'compact' | 'default' | 'comfortable'` = `'default'`
- `color`: `Color` = `'primary'`
- `value`: `string | null` = `null`
- `expanded`: `string[]` = `[]`
- `onselect`: `(item: I) => void`
- `item`: `Snippet<[I]>`
- `class`: `ClassValue | null`
- `ref`: `HTMLUListElement | null`

### TriggerAttributes

- `aria-haspopup`: `'dialog' | 'menu' | 'true'`
- `aria-expanded`: `boolean`
- `aria-controls`: `string`
- `aria-describedby`: `string`
- `onclick`: `(event: MouseEvent) => void`
- `onkeydown`: `(event: KeyboardEvent) => void`

### TypeaheadOptions

- `items`: `string`
- `timeout`: `number`
- `onmatch`: `(item: HTMLElement) => void`

### UIProviderProps

- `themes` (required): `Record<string, ThemeDefinition>`
- `theme`: `ThemeChoice`
- `light`: `string`
- `dark`: `string`
- `storageKey`: `string | false`
- `nonce`: `string`
- `defaults`: `DefaultsConfig`
- `display`: `DisplayOptions`
- `locale`: `LocaleOptions`
- `children`: `Snippet`

### VirtualItem

- `index` (required): `number`
- `key` (required): `VirtualKey`
- `start` (required): `number`
- `size` (required): `number`
- `end` (required): `number`

### VirtualList

- `items` (required): `VirtualItem[]`
- `totalSize` (required): `number`
- `viewport` (required): `Attachment<HTMLElement>`
- `measure` (required): `Attachment<HTMLElement>`
- `scrollToIndex` (required): `(index: number, options?: ScrollToIndexOptions) => void`

### VirtualListOptions

- `count` (required): `number`
- `itemSize` (required): `number | ((index: number) => number)`
- `overscan`: `number`
- `key`: `(index: number) => VirtualKey`
- `ssrHeight`: `number`

## CSS custom properties

- `--sv-control-lg`
- `--sv-control-md`
- `--sv-control-sm`
- `--sv-control-xl`
- `--sv-control-xs`
- `--sv-density-comfortable`
- `--sv-density-compact`
- `--sv-density-dense`
- `--sv-focus-offset`
- `--sv-focus-width`
- `--sv-golden-major`
- `--sv-golden-minor`
- `--sv-hairline`
- `--sv-leading-normal`
- `--sv-leading-snug`
- `--sv-leading-tight`
- `--sv-press-scale`
- `--sv-rule-total`
- `--sv-space-2`
- `--sv-space-3`
- `--sv-space-5`
- `--sv-space-8`
- `--sv-space-13`
- `--sv-space-21`
- `--sv-space-34`
- `--sv-space-55`
- `--sv-space-89`
- `--sv-space-144`
- `--sv-state-hover`
- `--sv-state-press`
- `--sv-text-display`
- `--sv-text-headline`
- `--sv-text-label`
- `--sv-text-lg`
- `--sv-text-md`
- `--sv-text-sm`
- `--sv-text-title`
- `--sv-text-xl`
- `--sv-text-xs`
- `--sv-tonal-text-mix`
- `--sv-tonal-wash`
- `--sv-weight-light`
- `--sv-weight-medium`
- `--sv-weight-regular`
- `--sv-weight-semibold`

## Error codes

- `SV1001` (error): The root ThemeProvider has no themes
- `SV1002` (error): Unknown theme
- `SV1003` (error): Invalid colour or variable name
- `SV1004` (error): Unsafe theme value
- `SV1005` (error): Invalid theme name
- `SV1006` (error): Invalid nonce
- `SV1007` (error): useTheme() outside a ThemeProvider
- `SV1008` (warning): Component rendered with no theme
- `SV2001` (error): Display thresholds out of order
- `SV2002` (warning): Invalid prop value
- `SV3001` (error): Portal target not found
- `SV3002` (error): Invalid item size
- `SV3003` (error): Measured item without an index
- `SV4001` (error): Closable chip that is also a button or a link
- `SV4002` (warning): Tooltip on a control without an accessible name
- `SV4003` (error): useToast() outside a UIProvider
- `SV4004` (warning): Layout part not directly inside AppLayout
- `SV4005` (warning): Two entries of a list with the same key
- `SV4006` (warning): A row of a description list outside one
- `SV4007` (warning): Tooltip's description replaced on its control
- `SV4008` (warning): A prop under its old name
- `SV4009` (warning): Menu radios that are not one choice of their group
- `SV4010` (warning): A table that pins more than one column
- `SV4011` (warning): A menu link that is checked, or a current item that is no link
- `SV4012` (warning): A bar that hides on scroll but is not sticky
- `SV4013` (warning): A table row that opens its detail and also goes somewhere
- `SV4014` (warning): A table with a detail but no itemKey
- `SV4015` (warning): A Badge used as a label
- `SV5001` (warning): Field, dialog or table without an accessible name
- `SV5002` (warning): Date or time not in the form the components read
