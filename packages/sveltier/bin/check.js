// `npx sveltier check`, the source half: reads the app's .svelte and .css files under src/ and
// reports what keeps a page from following the theme (colours typed by hand, spacing off the
// scale), Svelte 4 syntax, a root layout without the provider, and markup a component already
// makes. Plain Node, no dependencies. A finding on a line that holds `sveltier-check-ignore`, or
// right below one, is left out: a deliberate exception stays.
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/**
 * @typedef {'error' | 'warning' | 'hint'} Level
 * @typedef {{ level: Level, rule: string, message: string, file?: string, line?: number,
 *   column?: number, page?: string, view?: string }} Finding
 */

/** The spacing scale: `--sv-space-N` is N px at the default 16 px root. */
export const SPACE = [2, 3, 5, 8, 13, 21, 34, 55, 89, 144];
const IGNORE = 'sveltier-check-ignore';
const SKIP_DIRS = new Set(['node_modules', '.svelte-kit', '.git', 'build', 'dist']);

const COLOR_FUNCTION = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/gi;
const HEX = /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b/gi;
const NAMED =
	/(?<![\w-])(?:white|black|red|green|blue|gray|grey|silver|yellow|orange|purple|pink|navy|teal|maroon|olive|aqua|fuchsia|lime)(?![\w-])/gi;
/** Properties where a bare colour name is a colour, not a word. */
const COLOR_PROPERTY =
	/^(?:color|fill|stroke|caret-color|accent-color|outline(?:-color)?|text-decoration(?:-color)?|box-shadow|text-shadow|background(?:-color|-image)?|border(?:-(?:block|inline|top|right|bottom|left)(?:-(?:start|end))?)?(?:-color)?|--[\w-]+)$/;
const SPACE_PROPERTY =
	/^(?:margin|padding)(?:-(?:block|inline|top|right|bottom|left)(?:-(?:start|end))?)?$|^(?:row-|column-)?gap$/;

/** Markup a component already makes, as a hint. */
const HAND_MADE = [
	[/<table\b/g, 'a <table>', 'Table'],
	[/<select\b/g, 'a <select>', 'Select (or NativeSelect)'],
	[/<dialog\b/g, 'a <dialog>', 'Dialog (or Sheet)'],
	[/<textarea\b/g, 'a <textarea>', 'Textarea'],
	[/<input\b[^>]*\btype=["']?date\b/g, 'a date <input>', 'DatePicker'],
	[/<input\b[^>]*\btype=["']?(?:checkbox)\b/g, 'a checkbox <input>', 'Checkbox (or Switch)'],
	[/<input\b[^>]*\btype=["']?radio\b/g, 'a radio <input>', 'RadioGroup'],
	[/<input\b[^>]*\btype=["']?range\b/g, 'a range <input>', 'Slider'],
	[/<input\b[^>]*\btype=["']?number\b/g, 'a number <input>', 'NumberField'],
	[/<input\b[^>]*\btype=["']?file\b/g, 'a file <input>', 'FileField'],
	[/<button\b/g, 'a <button>', 'Button']
];

const SVELTE_4 = [
	[
		/^[ \t]*export\s+let\s/gm,
		'script',
		'`export let` is Svelte 4',
		'declare props with `let { name } = $props();`'
	],
	[
		/^[ \t]*\$:\s/gm,
		'script',
		'`$:` is Svelte 4',
		'use `$derived(...)` for a value or `$effect(() => ...)` for a side effect'
	],
	[
		/\bcreateEventDispatcher\b/g,
		'script',
		'`createEventDispatcher` is Svelte 4',
		'take a callback prop, like `let { onselect } = $props();`'
	],
	[/\son:([a-z]+)\s*=/g, 'markup', '`on:$1` is Svelte 4', 'write the attribute `on$1={...}`'],
	[
		/<slot\b/g,
		'markup',
		'`<slot>` is Svelte 4',
		'take a snippet prop and write `{@render children?.()}`'
	]
];

/**
 * Blank out a range of text, keeping its line ends so offsets still map to the same lines.
 * @param {string} text
 */
const blank = (text) => text.replace(/[^\n]/g, ' ');

/**
 * The parts of a .svelte file, each the full length of the file with the other parts blanked.
 * @param {string} code
 */
function parts(code) {
	const script = [];
	const style = [];
	let markup = code.replace(/<!--[\s\S]*?-->/g, blank);
	markup = markup.replace(
		/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/g,
		(_, open, body, close, offset) => {
			script.push([offset + open.length, body]);
			return blank(open) + blank(body) + blank(close);
		}
	);
	markup = markup.replace(
		/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/g,
		(_, open, body, close, offset) => {
			style.push([offset + open.length, body]);
			return blank(open) + blank(body) + blank(close);
		}
	);
	const only = (blocks) => {
		let out = blank(code);
		for (const [at, body] of blocks) out = out.slice(0, at) + body + out.slice(at + body.length);
		return out;
	};
	return { script: only(script), style: only(style), markup };
}

/**
 * Line and column (1-based) of an offset.
 * @param {string} text
 * @param {number} offset
 */
function position(text, offset) {
	const before = text.slice(0, offset);
	const line = before.split('\n').length;
	return { line, column: offset - before.lastIndexOf('\n') };
}

/**
 * The colour to use instead, by the property it was typed into.
 * @param {string} property
 */
function colorFor(property) {
	if (/^(?:color|fill|caret-color|text-decoration|text-shadow)/.test(property))
		return 'var(--sv-color-text) or var(--sv-color-text-muted)';
	if (property.startsWith('background'))
		return 'var(--sv-color-surface) or var(--sv-color-background)';
	if (/^(?:border|outline|stroke)/.test(property))
		return 'var(--sv-color-border) or var(--sv-color-border-soft)';
	return 'a var(--sv-color-*) role, such as var(--sv-color-primary) or var(--sv-color-surface)';
}

/**
 * Findings in CSS text (a .css file, a <style> block or a style attribute's declarations).
 * @param {string} css full-length text, other parts blanked
 * @param {(offset: number, level: Level, rule: string, message: string) => void} report
 */
function checkCss(css, report) {
	const text = css.replace(/\/\*[\s\S]*?\*\//g, blank);
	const declaration = /(--[\w-]+|[a-z-]+)\s*:\s*([^;{}]*)/g;
	for (const match of text.matchAll(declaration)) {
		const [whole, property, value] = match;
		if (text[match.index + whole.length] === '{') continue; // a selector such as a:hover
		const at = match.index + whole.indexOf(value, property.length);
		const colors = [...value.matchAll(HEX), ...value.matchAll(COLOR_FUNCTION)];
		if (COLOR_PROPERTY.test(property)) colors.push(...value.matchAll(NAMED));
		for (const color of colors) {
			if (
				/^\w+\($/.test(color[0]) &&
				/^[\w-]+\(\s*from\s+var\(--sv-/.test(value.slice(color.index))
			)
				continue;
			const shown = `\`${property}: ${value.trim().replace(/\s+/g, ' ')}\``;
			if (property.startsWith('--')) {
				report(
					at + color.index,
					'warning',
					'color-literal',
					`${shown} defines a colour of its own, the same in light and dark. Fine for a brand colour; for anything else use a var(--sv-color-*) role, or give the theme the colour (defineTheme) so dark mode gets its own value.`
				);
			} else if (/shadow$/.test(property)) {
				report(
					at + color.index,
					'warning',
					'color-literal',
					`${shown} types a shadow colour by hand. Use var(--sv-shadow), the theme's shadow, which changes with the theme and the mode.`
				);
			} else {
				report(
					at + color.index,
					'error',
					'color-literal',
					`${shown} types a colour by hand: it ignores the theme and stays the same in dark mode. Use ${colorFor(property)}; DESIGN.md (npx sveltier init) lists the theme's colours.`
				);
			}
			break;
		}
		if (!SPACE_PROPERTY.test(property)) continue;
		for (const px of value.matchAll(/(?<![\w.-])(\d+(?:\.\d+)?)px\b/g)) {
			const n = Number(px[1]);
			if (n <= 1) continue;
			const nearest = SPACE.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));
			if (nearest === n) {
				report(
					at + px.index,
					'hint',
					'space-scale',
					`\`${px[0]}\` in \`${property}\` is on the spacing scale: write var(--sv-space-${n}), which follows the user's font size.`
				);
			} else {
				report(
					at + px.index,
					'warning',
					'space-scale',
					`\`${px[0]}\` in \`${property}\` is off the spacing scale (${SPACE.join(', ')} px). Use the nearest step, var(--sv-space-${nearest}).`
				);
			}
		}
	}
}

/**
 * Findings in one file.
 * @param {string} code
 * @param {boolean} svelte
 * @returns {Omit<Finding, 'file'>[]}
 */
export function checkFile(code, svelte) {
	/** @type {Omit<Finding, 'file'>[]} */
	const found = [];
	const lines = code.split('\n');
	/** @type {(offset: number, level: Level, rule: string, message: string) => void} */
	const report = (offset, level, rule, message) => {
		const { line, column } = position(code, offset);
		if (lines[line - 1]?.includes(IGNORE) || lines[line - 2]?.includes(IGNORE)) return;
		if (found.some((f) => f.line === line && f.column === column)) return;
		found.push({ level, rule, message, line, column });
	};
	if (!svelte) {
		checkCss(code, report);
		return found;
	}
	const { script, style, markup } = parts(code);
	checkCss(style, report);
	for (const attr of markup.matchAll(/\bstyle=(["'])([\s\S]*?)\1/g)) {
		const at = attr.index + attr[0].indexOf(attr[2]);
		checkCss(blank(markup.slice(0, at)) + attr[2], report);
	}
	for (const attr of markup.matchAll(/\bstyle:([\w-]+)=(["'])([^"']*)\2/g)) {
		const at = attr.index + attr[0].indexOf(attr[3]);
		const declaration = `${attr[1]}: `;
		checkCss(blank(markup.slice(0, at - declaration.length)) + declaration + attr[3] + ';', report);
	}
	for (const [pattern, part, what, fix] of SVELTE_4) {
		const text = part === 'script' ? script : markup;
		for (const match of text.matchAll(pattern)) {
			const at = match.index + match[0].search(/\S/);
			report(
				at,
				'error',
				'svelte-4',
				`${what.replace('$1', match[1] ?? '')}, and Sveltier needs Svelte 5: ${fix.replaceAll('$1', match[1] ?? '')}.`
			);
		}
	}
	for (const [pattern, what, component] of HAND_MADE) {
		for (const match of markup.matchAll(pattern)) {
			report(
				match.index,
				'hint',
				'component',
				`${what} written by hand: ${component} from @sveltier/ui already does it, themed and accessible. Keep yours if it is on purpose.`
			);
		}
	}
	return found;
}

/**
 * Every .svelte and .css file under a folder, tests left out.
 * @param {string} folder
 * @returns {string[]}
 */
function sources(folder) {
	if (!existsSync(folder)) return [];
	return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
		const path = join(folder, entry.name);
		if (entry.isDirectory()) return SKIP_DIRS.has(entry.name) ? [] : sources(path);
		return /\.(svelte|css)$/.test(entry.name) && !/\.(test|spec)\./.test(entry.name) ? [path] : [];
	});
}

/** @param {string} path */
const posix = (path) => path.split(sep).join('/');

/**
 * The root layout's provider, which every app needs once.
 * @param {string} app
 * @returns {Finding[]}
 */
function provider(app) {
	const routes = join(app, 'src', 'routes');
	const layout = join(routes, '+layout.svelte');
	const root = existsSync(layout)
		? layout
		: existsSync(routes)
			? undefined
			: join(app, 'src', 'App.svelte');
	if (root && !existsSync(root)) return [];
	if (root && /<(?:UIProvider|ThemeProvider)\b/.test(readFileSync(root, 'utf8'))) return [];
	const file = posix(relative(app, root ?? layout));
	return [
		{
			level: 'error',
			rule: 'provider',
			file,
			message: `${root ? file : 'The app'} has no UIProvider${root ? '' : ` (no ${file})`}: components render without the theme's styles. Run npx sveltier init, which sets it up, or wrap the app in <UIProvider themes={monolith}> there.`
		}
	];
}

/**
 * Every source finding of an app.
 * @param {string} app the app's folder
 * @returns {Finding[]}
 */
export function checkSource(app) {
	const files = sources(join(app, 'src'));
	return [
		...provider(app),
		...files.flatMap((path) =>
			checkFile(readFileSync(path, 'utf8'), path.endsWith('.svelte')).map((f) => ({
				...f,
				file: posix(relative(app, path))
			}))
		)
	];
}

/**
 * The pages of a SvelteKit app that need no parameter: each folder under src/routes with a
 * +page.svelte, groups such as (app) left out of the path.
 * @param {string} app
 * @returns {string[]}
 */
export function routes(app) {
	const root = join(app, 'src', 'routes');
	if (!existsSync(root)) return ['/'];
	/** @type {string[]} */
	const found = [];
	/** @param {string} folder @param {string[]} path */
	const walk = (folder, path) => {
		const entries = readdirSync(folder, { withFileTypes: true });
		if (entries.some((e) => e.isFile() && e.name.startsWith('+page.svelte')))
			found.push('/' + path.join('/'));
		for (const entry of entries) {
			if (
				!entry.isDirectory() ||
				entry.name.includes('[') ||
				entry.name.startsWith('_') ||
				entry.name.startsWith('.')
			)
				continue;
			walk(join(folder, entry.name), /^\(.*\)$/.test(entry.name) ? path : [...path, entry.name]);
		}
	};
	walk(root, []);
	return found.length ? [...new Set(found)].sort() : ['/'];
}

const LEVELS = /** @type {const} */ (['error', 'warning', 'hint']);
const MAX_PAGES = 20;

/**
 * The report as text: a count, then the findings grouped by file or page.
 * @param {Finding[]} findings
 * @param {{ shots?: string[], notes?: string[] }} [extra]
 */
export function format(findings, { shots = [], notes = [] } = {}) {
	const count = (level) => findings.filter((f) => f.level === level).length;
	const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
	const lines = [
		`sveltier check: ${plural(count('error'), 'error')}, ${plural(count('warning'), 'warning')}, ${plural(count('hint'), 'hint')}`
	];
	/** @type {Map<string, Finding[]>} */
	const groups = new Map();
	for (const f of findings) {
		const key = f.file ?? `page ${f.page}`;
		groups.set(key, [...(groups.get(key) ?? []), f]);
	}
	for (const [key, group] of groups) {
		lines.push('', key);
		const sorted = [...group].sort(
			(a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || (a.line ?? 0) - (b.line ?? 0)
		);
		for (const f of sorted) {
			const where = f.line ? `${f.line}:${f.column}` : (f.view ?? '');
			lines.push(`  ${[where, f.level, f.rule].filter(Boolean).join('  ')}  ${f.message}`);
		}
	}
	if (shots.length)
		lines.push('', 'Screenshots, to look at the pages:', ...shots.map((s) => `  ${s}`));
	if (notes.length) lines.push('', ...notes);
	return lines.join('\n');
}

/**
 * A command-line option's value: `--name value` or `--name=value`.
 * @param {string[]} args
 * @param {string} name
 */
function option(args, name) {
	const at = args.findIndex((a) => a === `--${name}` || a.startsWith(`--${name}=`));
	if (at === -1) return undefined;
	return args[at].includes('=') ? args[at].slice(name.length + 3) : args[at + 1];
}

/**
 * `npx sveltier check [--url <address>] [--pages /,/settings] [--json]`, in the app's folder.
 * @param {string} app
 * @param {string[]} args
 * @returns {Promise<{ output: string, failed: boolean }>}
 */
export async function check(app, args) {
	const findings = checkSource(app);
	/** @type {string[]} */
	const notes = [];
	/** @type {string[]} */
	let shots = [];
	const url = option(args, 'url');
	const pageCheck = await import('./check-page.js');
	const chromium = await pageCheck.appChromium(app);
	if (!chromium) {
		notes.push(
			'Pages not checked: the app has no Playwright. Add it (npx sv add playwright, or pnpm add -D @playwright/test, then npx playwright install chromium), start the app, and run npx sveltier check --url http://localhost:5173.'
		);
	} else if (!url) {
		notes.push(
			'Pages not checked: start the app (pnpm dev) and pass its address, as in npx sveltier check --url http://localhost:5173.'
		);
	} else {
		const listed = option(args, 'pages');
		let pages = listed
			? listed
					.split(',')
					.map((p) => p.trim())
					.filter(Boolean)
			: routes(app);
		const rewritten = pages.find((p) => /^[a-z]:[\\/]/i.test(p));
		if (rewritten) {
			return {
				output: `--pages got ${rewritten}, a file path: the shell rewrote a page that starts with a slash (Git Bash does). Write the pages without it, as in --pages settings,about, or leave --pages out to check every page.`,
				failed: true
			};
		}
		pages = pages.map((p) => (p.startsWith('/') ? p : `/${p}`));
		if (pages.length > MAX_PAGES) {
			notes.push(
				`Checked the first ${MAX_PAGES} of ${pages.length} pages; name others with --pages.`
			);
			pages = pages.slice(0, MAX_PAGES);
		}
		const axe = pageCheck.appAxe(app);
		if (!axe)
			notes.push(
				'No axe-core in the app, so accessibility rules were not run: pnpm add -D axe-core.'
			);
		const out = join(app, '.sveltier', 'check');
		rmSync(out, { recursive: true, force: true });
		try {
			const result = await pageCheck.checkPages({ url, pages, chromium, axe, out });
			findings.push(...result.findings);
			shots = result.shots.map((s) => posix(relative(app, s)));
		} catch (error) {
			const text = String(error);
			findings.push({
				level: 'error',
				rule: 'browser',
				page: url,
				message: /Executable doesn't exist|install/i.test(text)
					? 'Playwright has no Chromium yet: run npx playwright install chromium.'
					: /ECONNREFUSED|ERR_CONNECTION/i.test(text)
						? `Nothing answers at ${url}: start the app (pnpm dev) and pass the address it prints.`
						: `The browser stopped: ${text.split('\n')[0]}`
			});
		}
		const ignore = join(app, '.gitignore');
		if (existsSync(ignore) && !readFileSync(ignore, 'utf8').includes('.sveltier'))
			notes.push('Add .sveltier/ to .gitignore: the screenshots are not source.');
	}
	const failed = findings.some((f) => f.level === 'error');
	const output = args.includes('--json')
		? JSON.stringify({ findings, screenshots: shots, notes }, null, '\t')
		: format(findings, { shots, notes });
	return { output, failed };
}
