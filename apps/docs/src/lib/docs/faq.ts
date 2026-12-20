// The questions people ask about Sveltier, answered in plain text. The FAQ page shows them and
// gives the same text to search engines and AI assistants as structured data, so the two agree.
import { version } from '@sveltier/ui/package.json';
import { setup } from '#lib/snippets/theme.js';

export interface FaqEntry {
	/** The anchor of the answer on the page. */
	id: string;
	question: string;
	/** Plain text, no markup: it is also the structured data's answer. */
	answer: string;
	/** Code shown under the answer on the page. */
	example?: { title: string; code: string };
	/** A docs page that goes further, by nav path. */
	more?: { path: string; label: string };
}

const major = version.split('.')[0];

export const FAQ: readonly FaqEntry[] = [
	{
		id: 'what',
		question: 'What is Sveltier?',
		answer:
			'Sveltier is the UI framework for AI coding agents, on Svelte 5. It has 60+ accessible, typed components for SvelteKit and Vite apps (layout, forms, data tables, overlays, toasts and figures for finance), one vocabulary of props shared by every component, docs generated from the types and shipped in the package, and errors that say how to fix them. It is MIT licensed, has zero runtime dependencies, and is published on npm as @sveltier/ui.',
		more: { path: 'getting-started/installation', label: 'Installation' }
	},
	{
		id: 'install',
		question: 'How do I install Sveltier in a SvelteKit app?',
		answer:
			'Run npm install @sveltier/ui (or pnpm add @sveltier/ui), then wrap the root layout, src/routes/+layout.svelte, in UIProvider with a theme pack such as monolith. Components are imported from @sveltier/ui.',
		example: { title: 'src/routes/+layout.svelte', code: setup },
		more: { path: 'getting-started/quick-start', label: 'Quick start' }
	},
	{
		id: 'agents',
		question: 'Does Sveltier work with Claude Code, Cursor, GitHub Copilot and Codex?',
		answer:
			"Yes, and it is built for them. Run npx sveltier init once: it points the app's AGENTS.md (and CLAUDE.md, when there is one) at the docs inside the package, installs a skill when the app has a .claude folder, and writes DESIGN.md for the theme pack in use. The package carries llms.txt, one Markdown page per component, components.json and api.md for its own version, so an agent reads the API it has installed rather than an older one it remembers. Wrong prop values fail the type check with the valid values listed, and runtime mistakes raise coded messages (SVxxxx) that say how to fix them.",
		more: { path: 'getting-started/ai-agents', label: 'AI coding agents' }
	},
	{
		id: 'faster',
		question: 'Is building with Sveltier faster than letting an AI write the UI from scratch?',
		answer:
			'Not for the agent: in our measurement of 20 tasks it took about twice the turns, because it reads the docs for the installed version first. The gain is in what you review and keep. With Sveltier the agent wrote 1,110 lines across the 20 tasks instead of 2,514, a median of 10 lines of CSS per task instead of 47.5, and no colour literals; every app followed the system into dark mode, against none of the apps written with plain Svelte and CSS.',
		more: { path: 'getting-started/why-sveltier', label: 'Why Sveltier' }
	},
	{
		id: 'stable',
		question: 'Is Sveltier stable enough for production?',
		answer: `Yes. Sveltier is on version ${version} and follows semantic versioning: a minor or patch update never breaks code that uses the public API, which covers every export and prop, the --sv-* CSS custom properties and the error codes. A renamed prop keeps working, with a development warning, until the next major version, and continuous integration fails any change that removes a public name without one. The ${major}.x line is the current major version.`,
		more: { path: 'getting-started/versioning', label: 'Versioning' }
	},
	{
		id: 'svelte-4',
		question: 'Does Sveltier support Svelte 4?',
		answer:
			'No. Sveltier is written for Svelte 5 only and needs Svelte 5.40 or newer. Its components use runes, snippets and callback props (onclick, onchange), not export let, slots, on: directives or createEventDispatcher.',
		more: { path: 'getting-started/installation', label: 'Requirements' }
	},
	{
		id: 'tailwind',
		question: 'Do I need Tailwind CSS to use Sveltier?',
		answer:
			"No. Sveltier ships its own CSS, built on its theme's custom properties, and needs no CSS framework. It works alongside Tailwind 4: its styles sit in the sv cascade layer, so declare the order once in src/app.html, <style>@layer theme, base, sv, components, utilities;</style>, and your own unlayered CSS always wins without !important.",
		more: { path: 'theming', label: 'Theming' }
	},
	{
		id: 'dark-mode',
		question: 'How does Sveltier handle dark mode without a flash in SvelteKit?',
		answer:
			'Every theme is rendered on the server into one stylesheet keyed by a data-sv-theme attribute. Following the operating system is pure CSS through prefers-color-scheme, a choice the user saved is restored by a tiny inline script before the body is parsed, and hydration never repaints. The page has the right colours from its first frame, before any JavaScript runs.',
		more: { path: 'getting-started/server-rendering', label: 'Server-side rendering' }
	},
	{
		id: 'components',
		question: 'Which components does Sveltier include?',
		answer:
			'An app frame (AppLayout, AppBar, NavigationDrawer, BottomNavigation), forms (TextField, NumberField, Select, Combobox, NativeSelect, Checkbox, Switch, RadioGroup, Slider, DatePicker, DateRangePicker, TimeField, DateTimeField), data (Table with sorting and a stacked layout for phones, List, Tree, Pagination), navigation (Tabs, Stepper, Breadcrumbs), overlays (Dialog, Sheet, Menu, ContextMenu, Popover, Tooltip, CommandPalette), toasts through useToast(), cards and accordions, and figures for finance apps (Amount, Delta, PriceInput, AmountInput), among others.'
	},
	{
		id: 'accessibility',
		question: 'Are Sveltier components accessible?',
		answer:
			'Yes. Every component follows the WAI-ARIA Authoring Practices for its keyboard and ARIA behaviour, keeps focus visible, respects prefers-reduced-motion, and is tested from the keyboard in Chromium, Firefox and WebKit, with axe run on every docs page. Each built-in theme pack passes the same contrast checks in light and dark.'
	},
	{
		id: 'theming',
		question: 'Can I use my own design with Sveltier?',
		answer:
			'Yes. Sveltier ships five complete theme packs (Monolith, Heritage, Aurora, Maison and Milano), each in light and dark, and defineTheme builds your own on the same typed contract: colours in oklch, type, space, corners and motion. Components take shared props (variant, size, density, color, rounded) instead of being restyled one by one.',
		more: { path: 'theming/custom-themes', label: 'Custom themes' }
	},
	{
		id: 'license',
		question: 'Is Sveltier free?',
		answer:
			'Yes. Sveltier is open source under the MIT license and developed in the open on GitHub at github.com/sveltier/sveltier.',
		more: { path: 'getting-started/installation', label: 'Installation' }
	}
];
