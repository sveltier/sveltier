// The docs navigation. One source for the sidebar, previous/next links, page eyebrows and
// the test suites that visit every page.

export interface NavItem {
	title: string;
	/** Pathname without a leading slash, as SvelteKit's resolve() expects. */
	path: string;
}

export interface NavGroup {
	title: string;
	items: NavItem[];
}

export const NAV: NavGroup[] = [
	{
		title: 'Getting started',
		items: [
			{ title: 'Why Sveltier', path: 'getting-started/why-sveltier' },
			{ title: 'Installation', path: 'getting-started/installation' },
			{ title: 'Quick start', path: 'getting-started/quick-start' },
			{ title: 'Templates', path: 'getting-started/templates' },
			{ title: 'SvelteKit', path: 'getting-started/sveltekit' },
			{ title: 'Vite', path: 'getting-started/vite' },
			{ title: 'Fonts', path: 'getting-started/fonts' },
			{ title: 'Server-side rendering', path: 'getting-started/server-rendering' },
			{ title: 'AI coding agents', path: 'getting-started/ai-agents' },
			{ title: 'Versioning', path: 'getting-started/versioning' },
			{ title: 'FAQ', path: 'getting-started/faq' }
		]
	},
	{
		title: 'Theming',
		items: [
			{ title: 'Overview', path: 'theming' },
			{ title: 'Custom themes', path: 'theming/custom-themes' },
			{ title: 'Theme contract', path: 'theming/contract' },
			{ title: 'Colours', path: 'theming/colors' },
			{ title: 'Design scale', path: 'theming/scale' }
		]
	},
	{
		title: 'Theme packs',
		items: [
			{ title: 'All packs', path: 'theme-packs' },
			{ title: 'Monolith', path: 'theme-packs/monolith' },
			{ title: 'Heritage', path: 'theme-packs/heritage' },
			{ title: 'Aurora', path: 'theme-packs/aurora' },
			{ title: 'Maison', path: 'theme-packs/maison' },
			{ title: 'Milano', path: 'theme-packs/milano' }
		]
	},
	{
		title: 'Tools',
		items: [
			{ title: 'Playground', path: 'tools/playground' },
			{ title: 'Theme builder', path: 'tools/theme-builder' }
		]
	},
	{
		title: 'Core',
		items: [
			{ title: 'Defaults', path: 'core/defaults' },
			{ title: 'Shared props', path: 'core/shared-props' },
			{ title: 'Styling', path: 'core/styling' },
			{ title: 'Display', path: 'core/display' },
			{ title: 'Locale', path: 'core/locale' },
			{ title: 'Building components', path: 'core/building-components' }
		]
	},
	{
		title: 'Layout',
		items: [
			{ title: 'App layout', path: 'layout/app-layout' },
			{ title: 'Grid', path: 'layout/grid' },
			{ title: 'Splitter', path: 'layout/splitter' }
		]
	},
	{
		title: 'Components',
		items: [
			{ title: 'Accordion', path: 'components/accordion' },
			{ title: 'Alert', path: 'components/alert' },
			{ title: 'Avatar', path: 'components/avatar' },
			{ title: 'Badge', path: 'components/badge' },
			{ title: 'Breadcrumbs', path: 'components/breadcrumbs' },
			{ title: 'Button', path: 'components/button' },
			{ title: 'ButtonGroup', path: 'components/button-group' },
			{ title: 'Card', path: 'components/card' },
			{ title: 'Chip', path: 'components/chip' },
			{ title: 'Divider', path: 'components/divider' },
			{ title: 'Icon', path: 'components/icon' },
			{ title: 'List', path: 'components/list' },
			{ title: 'Pagination', path: 'components/pagination' },
			{ title: 'Progress', path: 'components/progress' },
			{ title: 'SegmentedControl', path: 'components/segmented-control' },
			{ title: 'Skeleton', path: 'components/skeleton' },
			{ title: 'Stepper', path: 'components/stepper' },
			{ title: 'Table', path: 'components/table' },
			{ title: 'Tabs', path: 'components/tabs' },
			{ title: 'Timeline', path: 'components/timeline' },
			{ title: 'Tree', path: 'components/tree' }
		]
	},
	{
		title: 'Forms',
		items: [
			{ title: 'Form and validation', path: 'forms/form' },
			{ title: 'TextField', path: 'forms/text-field' },
			{ title: 'Textarea', path: 'forms/textarea' },
			{ title: 'FileField', path: 'forms/file-field' },
			{ title: 'NumberField', path: 'forms/number-field' },
			{ title: 'NativeSelect', path: 'forms/native-select' },
			{ title: 'Select', path: 'forms/select' },
			{ title: 'Combobox', path: 'forms/combobox' },
			{ title: 'DatePicker', path: 'forms/date-picker' },
			{ title: 'DateRangePicker', path: 'forms/date-range-picker' },
			{ title: 'Calendar', path: 'forms/calendar' },
			{ title: 'TimeField', path: 'forms/time-field' },
			{ title: 'DateTimeField', path: 'forms/date-time-field' },
			{ title: 'OtpInput', path: 'forms/otp-input' },
			{ title: 'Checkbox', path: 'forms/checkbox' },
			{ title: 'Switch', path: 'forms/switch' },
			{ title: 'RadioGroup', path: 'forms/radio-group' },
			{ title: 'Slider', path: 'forms/slider' },
			{ title: 'Field', path: 'forms/field' }
		]
	},
	{
		title: 'Overlays',
		items: [
			{ title: 'Dialog', path: 'overlays/dialog' },
			{ title: 'Sheet', path: 'overlays/sheet' },
			{ title: 'Popover', path: 'overlays/popover' },
			{ title: 'Menu', path: 'overlays/menu' },
			{ title: 'ContextMenu', path: 'overlays/context-menu' },
			{ title: 'CommandPalette', path: 'overlays/command-palette' },
			{ title: 'Tooltip', path: 'overlays/tooltip' },
			{ title: 'Toast', path: 'overlays/toast' }
		]
	},
	{
		title: 'Finance',
		items: [
			{ title: 'Amount', path: 'finance/amount' },
			{ title: 'Delta', path: 'finance/delta' },
			{ title: 'PriceInput', path: 'finance/price-input' },
			{ title: 'AmountInput', path: 'finance/amount-input' },
			{ title: 'Guilloche', path: 'finance/guilloche' },
			{ title: 'Ledger', path: 'finance/ledger' },
			{ title: 'Odometer', path: 'finance/odometer' },
			{ title: 'PinPad', path: 'finance/pin-pad' },
			{ title: 'Receipt', path: 'finance/receipt' },
			{ title: 'SecureMask', path: 'finance/secure-mask' }
		]
	},
	{
		title: 'Primitives',
		items: [
			{ title: 'Focus', path: 'primitives/focus' },
			{ title: 'Layers', path: 'primitives/layers' },
			{ title: 'Portal and modality', path: 'primitives/modality' },
			{ title: 'Positioning', path: 'primitives/positioning' },
			{ title: 'Keyboard', path: 'primitives/keyboard' },
			{ title: 'Motion', path: 'primitives/motion' },
			{ title: 'Virtual lists', path: 'primitives/virtual-lists' }
		]
	},
	{
		title: 'Accessibility',
		items: [{ title: 'Overview', path: 'accessibility' }]
	},
	{
		title: 'API',
		items: [
			{ title: 'UIProvider', path: 'api/ui-provider' },
			{ title: 'ThemeProvider', path: 'api/theme-provider' },
			{ title: 'useTheme', path: 'api/use-theme' },
			{ title: 'defineTheme', path: 'api/define-theme' },
			{ title: 'themeCss and themeScript', path: 'api/theme-css' },
			{ title: 'DefaultsProvider', path: 'api/defaults-provider' },
			{ title: 'useDefaults', path: 'api/use-defaults' },
			{ title: 'sharedClasses', path: 'api/shared-classes' },
			{ title: 'useDisplay', path: 'api/use-display' },
			{ title: 'useLocale', path: 'api/use-locale' },
			{ title: 'Errors', path: 'errors' }
		]
	}
];

export const FLAT: Array<NavItem & { group: string }> = NAV.flatMap((group) =>
	group.items.map((item) => ({ ...item, group: group.title }))
);

/** Normalises a URL pathname (with or without base, slashes) to a nav path. */
export function toNavPath(pathname: string, base = ''): string {
	return pathname.slice(base.length).replace(/^\/+|\/+$/g, '');
}

export function locate(path: string) {
	const index = FLAT.findIndex((item) => item.path === path);
	return {
		current: FLAT[index],
		previous: index > 0 ? FLAT[index - 1] : undefined,
		next: index >= 0 && index < FLAT.length - 1 ? FLAT[index + 1] : undefined
	};
}
