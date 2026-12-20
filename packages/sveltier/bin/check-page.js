// `npx sveltier check --url <address>`, the page half: opens each page of the running app in the
// app's own Playwright (Chromium), in light and dark, at a phone and a desktop width, and reports
// what an agent cannot see: axe violations, a page wider than the phone, parts that stay light in
// dark mode, focus without a visible ring, console errors and Sveltier warnings. It saves a
// screenshot of each view for an agent that reads images. The package adds no dependency: the
// browser comes from the app's Playwright, axe from the app's axe-core when it has one.
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/** @typedef {import('./check.js').Finding} Finding */

export const WIDTHS = /** @type {const} */ ([375, 1280]);
export const MODES = /** @type {const} */ (['light', 'dark']);
const TABS = 6;

/**
 * The packages the app's package.json depends on.
 * @param {string} app
 */
function listed(app) {
	try {
		const manifest = JSON.parse(readFileSync(join(app, 'package.json'), 'utf8'));
		return new Set(Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }));
	} catch {
		return new Set();
	}
}

/**
 * The app's Playwright Chromium, or undefined when its package.json lists no Playwright.
 * @param {string} app
 */
export async function appChromium(app) {
	const require = createRequire(join(app, 'package.json'));
	const deps = listed(app);
	for (const name of ['playwright', '@playwright/test'].filter((n) => deps.has(n))) {
		try {
			const module = await import(pathToFileURL(require.resolve(name)).href);
			const chromium = module.chromium ?? module.default?.chromium;
			if (chromium) return chromium;
		} catch {
			// not installed under this name
		}
	}
	return undefined;
}

/**
 * The source of axe-core when the app lists it (or @axe-core/playwright, which brings it).
 * @param {string} app
 */
export function appAxe(app) {
	const require = createRequire(join(app, 'package.json'));
	const deps = listed(app);
	const tries = [];
	if (deps.has('axe-core')) tries.push(() => require.resolve('axe-core/axe.min.js'));
	if (deps.has('@axe-core/playwright'))
		tries.push(() =>
			createRequire(require.resolve('@axe-core/playwright')).resolve('axe-core/axe.min.js')
		);
	for (const resolve of tries) {
		try {
			return readFileSync(resolve(), 'utf8');
		} catch {
			// not installed this way
		}
	}
	return undefined;
}

/**
 * A short name for a page, for its screenshots.
 * @param {string} path
 */
const slug = (path) => path.replace(/^\/|\/$/g, '').replace(/[^\w-]+/g, '-') || 'home';

/** In the page: a short, readable description of an element. */
const DESCRIBE = `(el) => {
	const classes = [...el.classList].filter((c) => !/^svelte-/.test(c)).slice(0, 2);
	const name = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + classes.map((c) => '.' + c).join('');
	const text = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ');
	return text ? name + ' "' + (text.length > 40 ? text.slice(0, 40) + '…' : text) + '"' : name;
}`;

/** In the page: the outermost elements that stick out past the right edge of the viewport. */
const OVERFLOW = `() => {
	const describe = ${DESCRIBE};
	const width = document.documentElement.clientWidth;
	if (document.documentElement.scrollWidth <= width + 1) return [];
	const clipped = (el) => {
		for (let p = el.parentElement; p && p !== document.body; p = p.parentElement)
			if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX)) return true;
		return false;
	};
	const out = [];
	for (const el of document.body.querySelectorAll('*')) {
		const box = el.getBoundingClientRect();
		if (box.width === 0 || box.right <= width + 1 || clipped(el)) continue;
		const parent = el.parentElement?.getBoundingClientRect();
		if (parent && parent.right > width + 1 && el.parentElement !== document.body) continue;
		out.push(describe(el) + ' is ' + Math.round(box.right) + ' px wide');
		if (out.length === 3) break;
	}
	return out.length ? out : ['the page is ' + document.documentElement.scrollWidth + ' px wide'];
}`;

/** In the page: whether the theme in effect is dark, and the large parts that stay light. */
const STAYS_LIGHT = `() => {
	const describe = ${DESCRIBE};
	const scheme = (el) => getComputedStyle(el).colorScheme;
	const themed = document.querySelector('[data-sv-theme]') ?? document.documentElement;
	if (!/dark/.test(scheme(themed)) && !/dark/.test(scheme(document.documentElement))) return null;
	const canvas = document.createElement('canvas');
	canvas.width = canvas.height = 1;
	const pen = canvas.getContext('2d', { willReadFrequently: true });
	const light = (color) => {
		pen.clearRect(0, 0, 1, 1);
		pen.fillStyle = '#000';
		pen.fillStyle = color;
		pen.fillRect(0, 0, 1, 1);
		const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data;
		if (a < 128) return false;
		const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
		return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b) > 0.5;
	};
	const area = innerWidth * innerHeight * 0.01;
	const out = [];
	const flagged = new Set();
	for (const el of document.body.querySelectorAll('*')) {
		const style = getComputedStyle(el);
		if (!/dark/.test(style.colorScheme) || !light(style.backgroundColor)) continue;
		const box = el.getBoundingClientRect();
		if (box.width * box.height < area) continue;
		let inside = false;
		for (const f of flagged) if (f.contains(el)) inside = true;
		if (inside) continue;
		flagged.add(el);
		out.push(describe(el) + ' has background ' + style.backgroundColor);
		if (out.length === 5) break;
	}
	return out;
}`;

/** In the page: the outline, shadow and border of the focused element and its near ancestors. */
const FOCUS_STYLE = `(el) => {
	const out = [];
	for (let node = el, i = 0; node && i < 4; node = node.parentElement, i++) {
		for (const pseudo of [null, '::before', '::after']) {
			const s = getComputedStyle(node, pseudo);
			out.push(s.outlineStyle + s.outlineWidth + s.outlineColor + s.boxShadow + s.borderColor + s.backgroundColor);
		}
	}
	return out.join('|');
}`;

/**
 * Checks each page of the running app and saves a screenshot of each view.
 * @param {{ url: string, pages: string[], chromium: any, axe?: string, out: string }} options
 * @returns {Promise<{ findings: Finding[], shots: string[] }>}
 */
export async function checkPages({ url, pages, chromium, axe, out }) {
	/** @type {Finding[]} */
	const findings = [];
	/** @type {string[]} */
	const shots = [];
	mkdirSync(out, { recursive: true });
	const browser = await chromium.launch();
	try {
		for (const path of pages) {
			const address = new URL(path, url).href;
			/** @type {(level: import('./check.js').Level, rule: string, message: string, view?: string) => void} */
			const report = (level, rule, message, view) => {
				if (!findings.some((f) => f.page === path && f.rule === rule && f.message === message))
					findings.push({ level, rule, message, page: path, view });
			};
			for (const mode of MODES) {
				const context = await browser.newContext({
					colorScheme: mode,
					reducedMotion: 'reduce',
					viewport: { width: WIDTHS[1], height: 800 }
				});
				const page = await context.newPage();
				page.on('console', (message) => {
					const text = message.text();
					// The page's own status is reported once, as a page finding.
					if (message.location().url === address && text.startsWith('Failed to load resource'))
						return;
					if (text.includes('[sveltier SV'))
						report(
							message.type() === 'error' ? 'error' : 'warning',
							'console',
							text.split('\n')[0],
							mode
						);
					else if (message.type() === 'error')
						report('error', 'console', `Console error: ${text.split('\n')[0]}`, mode);
				});
				page.on('pageerror', (error) =>
					report('error', 'console', `Uncaught error: ${error.message.split('\n')[0]}`, mode)
				);
				let response;
				try {
					response = await page.goto(address, { waitUntil: 'load', timeout: 30_000 });
					await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});
					await page.evaluate(() => document.fonts.ready);
				} catch (error) {
					report(
						'error',
						'page',
						`${address} could not be opened: ${String(error).split('\n')[0]}`
					);
					await context.close();
					break;
				}
				if (response && response.status() >= 400) {
					report('error', 'page', `${address} answered ${response.status()}.`);
					await context.close();
					break;
				}
				if (axe) await axeCheck(page, axe, mode, report);
				if (mode === 'dark') {
					const light = await page.evaluate(`(${STAYS_LIGHT})()`);
					if (light === null) {
						report(
							'hint',
							'dark-mode',
							'The page did not turn dark when the system is dark, so dark mode was not checked. If the app should follow the system, leave UIProvider\'s mode at "system".'
						);
					} else {
						for (const part of light)
							report(
								'error',
								'dark-mode',
								`Stays light in dark mode: ${part}. Give it a theme colour, such as var(--sv-color-surface), or use a component.`,
								'dark'
							);
					}
				} else {
					await focusCheck(page, report);
				}
				for (const width of [...WIDTHS].reverse()) {
					if (width !== WIDTHS[1]) {
						// A fresh load at the new width, as a phone opens the page.
						await page.setViewportSize({ width, height: 800 });
						await page.reload({ waitUntil: 'load' });
						await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});
					}
					if (width === WIDTHS[0]) {
						for (const part of await page.evaluate(`(${OVERFLOW})()`))
							report(
								'error',
								'overflow',
								`Wider than a ${width} px phone, so it scrolls sideways: ${part}. Let it wrap, shrink or scroll inside its own container.`,
								`${mode} ${width}`
							);
					}
					const file = join(out, `${slug(path)}-${mode}-${width}.png`);
					await page.screenshot({ path: file, fullPage: true });
					shots.push(file);
				}
				await context.close();
			}
		}
	} finally {
		await browser.close();
	}
	return { findings, shots };
}

/**
 * axe on the page as it is: WCAG 2.1 A and AA.
 * @param {any} page
 * @param {string} axe
 * @param {string} mode
 * @param {(level: import('./check.js').Level, rule: string, message: string, view?: string) => void} report
 */
async function axeCheck(page, axe, mode, report) {
	await page.addScriptTag({ content: axe });
	const violations = await page.evaluate(async () => {
		// @ts-expect-error axe is the script just added
		const result = await window.axe.run(document, {
			runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }
		});
		return result.violations.map((/** @type {any} */ v) => ({
			id: v.id,
			impact: v.impact,
			help: v.help,
			url: v.helpUrl,
			nodes: v.nodes.slice(0, 3).map((/** @type {any} */ n) => ({
				target: n.target.join(' '),
				summary: (n.failureSummary ?? '').split('\n')[1]?.trim() ?? ''
			}))
		}));
	});
	for (const v of violations) {
		for (const node of v.nodes) {
			report(
				v.impact === 'critical' || v.impact === 'serious' ? 'error' : 'warning',
				`axe ${v.id}`,
				`${v.help}: ${node.target}${node.summary ? ` (${node.summary})` : ''}. ${v.url}`,
				mode
			);
		}
	}
}

/**
 * Tabs through the first controls and reports those that look the same focused and not.
 * @param {any} page
 * @param {(level: import('./check.js').Level, rule: string, message: string, view?: string) => void} report
 */
async function focusCheck(page, report) {
	await page.evaluate(
		`window.__svDescribe = ${DESCRIBE}; window.__svFocusStyle = ${FOCUS_STYLE}; document.body.focus();`
	);
	for (let i = 0; i < TABS; i++) {
		await page.keyboard.press('Tab');
		const same = await page.evaluate(`(async () => {
			const el = document.activeElement;
			if (!el || el === document.body) return null;
			const frame = () => new Promise(requestAnimationFrame);
			await frame();
			const focused = __svFocusStyle(el);
			el.blur();
			await frame();
			await frame();
			const unfocused = __svFocusStyle(el);
			el.focus();
			return focused === unfocused ? __svDescribe(el) : '';
		})()`);
		if (same === null) break;
		if (same)
			report(
				'error',
				'focus',
				`No visible focus: ${same} looks the same focused from the keyboard. Keep the component's focus ring, or add one with :focus-visible.`,
				'light'
			);
	}
}
