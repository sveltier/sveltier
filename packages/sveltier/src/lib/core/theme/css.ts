import type { ErrorCode } from '../errors/codes.js';
import { sveltierError } from '../errors/errors.js';
import type { ThemeChoice, ThemeDefinition } from './types.js';

export const THEME_ATTRIBUTE = 'data-sv-theme';

const NAME = /^(?!system$)[a-z][\w-]*$/i;
const KEY = /^[a-z][\w-]*$/i;
const UNSAFE = /[<>{};]/;
const NONCE = /^[\w+/=-]+$/;

function check(ok: unknown, code: ErrorCode, message: string): asserts ok {
	if (!ok) throw sveltierError(code, message);
}

/** `{color-scheme:…;--sv-color-scrim:…;--sv-color-x:…;--sv-color-on-x:…;--sv-var:…}` for one theme. */
function block(theme: ThemeDefinition | undefined, name: string, registered: string): string {
	check(theme, 'SV1002', `Unknown theme "${name}". Registered: ${registered}.`);
	// The veil behind modal layers: the theme's ink over a light theme, its background over a
	// dark one. Written here, where the mode is known: bundlers rewrite CSS light-dark() into
	// variables that only their own color-scheme rules set, and these themes are set at runtime.
	const scrim = theme.dark ? 'var(--sv-color-background) 61.8%' : 'var(--sv-color-text) 38.2%';
	let out = `color-scheme:${theme.dark ? 'dark' : 'light'};--sv-color-scrim:color-mix(in oklch,${scrim},transparent)`;
	const entries = [
		...Object.entries(theme.colors).map(([k, v]) => [`color-${k}`, v]),
		...Object.entries(theme.variables)
	];
	for (const [key, value] of entries) {
		check(
			KEY.test(key),
			'SV1003',
			`Invalid colour or variable name "${key}". Use letters, digits, - and _, starting with a letter.`
		);
		check(
			!UNSAFE.test(String(value)),
			'SV1004',
			`Unsafe value for "${key}": it contains <, >, {, } or ;. Use a plain CSS value.`
		);
		out += `;--sv-${key}:${value}`;
	}
	return `{${out}}`;
}

export interface ThemeCssOptions {
	themes: Record<string, ThemeDefinition>;
	/** Theme used by "system" when the OS prefers light. */
	light: string;
	/** Theme used by "system" when the OS prefers dark. */
	dark: string;
	/** What `<html>` shows before any attribute is set (no JavaScript, nothing stored). */
	fallback: ThemeChoice;
}

/**
 * One stylesheet for every theme, keyed by `data-sv-theme`. "system" is pure CSS
 * (`prefers-color-scheme`), so the right theme paints before any JavaScript runs.
 * It also holds a `.sv-color-<name>` class for every colour with an `on-` colour (intents
 * and custom colours), which a component's `color` prop sets, and a `.sv-color-on-<name>` class
 * that swaps the two, for drawing in the on-colour on a filled surface.
 *
 * @example
 * // The stylesheet the root provider writes, for a server that renders <head> itself.
 * const css = themeCss({ themes: monolith, light: 'monolith-light', dark: 'monolith-dark', fallback: 'system' });
 */
export function themeCss({ themes, light, dark, fallback }: ThemeCssOptions): string {
	const attr = (name: string) => `[${THEME_ATTRIBUTE}="${name}"]`;
	const bare = `:root:not([${THEME_ATTRIBUTE}])`;
	const system = attr('system') + (fallback === 'system' ? `,${bare}` : '');
	const colors = new Set<string>();
	const registered = Object.keys(themes).join(', ');
	let css = '';
	for (const [name, theme] of Object.entries(themes)) {
		check(
			NAME.test(name),
			'SV1005',
			`Invalid theme name "${name}". Use letters, digits, - and _, starting with a letter; "system" is reserved.`
		);
		css += attr(name) + block(theme, name, registered);
		for (const key in theme.colors) if (key.startsWith('on-')) colors.add(key.slice(3));
	}
	css += `@media (prefers-color-scheme:light){${system}${block(themes[light], light, registered)}}`;
	css += `@media (prefers-color-scheme:dark){${system}${block(themes[dark], dark, registered)}}`;
	if (fallback !== 'system') css += bare + block(themes[fallback], fallback, registered);
	let classes = '';
	for (const color of colors) {
		// A colour and its on-colour, and the reverse for drawing in the on-colour on a filled
		// surface (`color="on-primary"`).
		const fill = `--sv-color-${color}`;
		const on = `--sv-color-on-${color}`;
		classes += `.sv-color-${color}{--sv-color:var(${fill});--sv-on-color:var(${on})}`;
		classes += `.sv-color-on-${color}{--sv-color:var(${on});--sv-on-color:var(${fill})}`;
	}
	return `@layer sv.tokens,sv.base,sv.components,sv.utilities;@layer sv.tokens{${css}}@layer sv.base{${classes}}`;
}

/**
 * Render-blocking script for `<head>`: applies a stored choice to `<html>` before the body
 * is parsed, if it is one of `choices`. Exposed so a Content Security Policy can hash it.
 *
 * @example
 * const script = themeScript('sv-theme', ['system', ...Object.keys(monolith)]);
 * // Allow it in script-src by the sha256 of `script`, or pass a nonce to UIProvider.
 */
export function themeScript(storageKey: string, choices: string[]): string {
	const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
	return `(function(){try{var t=localStorage.getItem(${json(storageKey)});if(${json(choices)}.indexOf(t)>-1)document.documentElement.setAttribute("${THEME_ATTRIBUTE}",t)}catch(e){}})()`;
}

/** Markup for `<svelte:head>`: the theme stylesheet, then the optional script. */
export function themeHead(css: string, script: string, nonce?: string): string {
	check(
		nonce === undefined || NONCE.test(nonce),
		'SV1006',
		'Invalid nonce. Pass the base64 nonce of your Content Security Policy as it is.'
	);
	const attr = nonce ? ` nonce="${nonce}"` : '';
	return `<style id="sv-theme"${attr}>${css}</style>${script && `<script${attr}>${script}</script>`}`;
}
