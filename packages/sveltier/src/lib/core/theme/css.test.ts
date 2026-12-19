import { describe, expect, it } from 'vitest';
import { monolith, monolithDark, monolithLight } from '../../themes/monolith.js';
import { defineTheme } from './define.js';
import { themeCss, themeHead, themeScript } from './css.js';
import { INTENT_COLORS } from './types.js';

const themes = monolith;
const light = 'monolith-light';
const dark = 'monolith-dark';

describe('themeCss', () => {
	const css = themeCss({ themes, light, dark, fallback: 'system' });

	it('wraps everything in the tokens layer after the layer order statement', () => {
		expect(css.startsWith('@layer sv.tokens,sv.base,sv.components,sv.utilities;')).toBe(true);
		expect(css).toContain('@layer sv.tokens{');
	});

	it('emits one rule per theme with colours, on- colours, variables and color-scheme', () => {
		expect(css).toContain('[data-sv-theme="monolith-dark"]{color-scheme:dark;');
		expect(css).toContain('[data-sv-theme="monolith-light"]{color-scheme:light;');
		expect(css).toContain(`--sv-color-primary:${monolithDark.colors.primary}`);
		expect(css).toContain(`--sv-color-on-primary:${monolithDark.colors['on-primary']}`);
		expect(css).toContain(`--sv-font-ui:${monolithLight.variables['font-ui']}`);
		expect(css).toContain(`--sv-duration-normal:${monolithLight.variables['duration-normal']}`);
	});

	it('gives each theme a scrim in its own tone: the ink over light, the background over dark', () => {
		expect(css).toContain(
			'[data-sv-theme="monolith-light"]{color-scheme:light;--sv-color-scrim:color-mix(in oklch,var(--sv-color-text) 38.2%,transparent)'
		);
		expect(css).toContain(
			'[data-sv-theme="monolith-dark"]{color-scheme:dark;--sv-color-scrim:color-mix(in oklch,var(--sv-color-background) 61.8%,transparent)'
		);
	});

	it('maps "system" and a bare <html> to prefers-color-scheme', () => {
		expect(css).toContain(
			'@media (prefers-color-scheme:dark){[data-sv-theme="system"],:root:not([data-sv-theme]){color-scheme:dark;'
		);
		expect(css).toContain(
			'@media (prefers-color-scheme:light){[data-sv-theme="system"],:root:not('
		);
	});

	it('maps a bare <html> to a named fallback theme', () => {
		const named = themeCss({ themes, light, dark, fallback: dark });
		expect(named).toContain(':root:not([data-sv-theme]){color-scheme:dark;');
		expect(named).not.toContain(',:root:not(');
	});

	it('rejects unsafe names and values', () => {
		expect(() =>
			themeCss({
				themes: { 'a"]{}': monolithDark },
				light: 'a"]{}',
				dark: 'a"]{}',
				fallback: 'system'
			})
		).toThrow(/SV1005\] Invalid theme name/);
		expect(() =>
			themeCss({
				themes: { system: monolithDark },
				light: 'system',
				dark: 'system',
				fallback: 'system'
			})
		).toThrow(/SV1005\] Invalid theme name/);
		const evil = defineTheme(
			{ colors: { primary: 'red}</style><script>alert(1)</script>' } },
			monolithLight
		);
		expect(() =>
			themeCss({ themes: { evil }, light: 'evil', dark: 'evil', fallback: 'system' })
		).toThrow(/SV1004\] Unsafe value for "color-primary"/);
	});

	it('emits custom colours under --sv-color-*, with a colour class', () => {
		const custom = defineTheme({ colors: { 'ui-brand': 'oklch(0.5 0.1 300)' } }, monolithLight);
		const out = themeCss({
			themes: { custom },
			light: 'custom',
			dark: 'custom',
			fallback: 'system'
		});
		expect(out).toContain('--sv-color-ui-brand:oklch(0.5 0.1 300)');
		expect(out).toContain('--sv-color-on-ui-brand:oklch(0.985 0.005 300)');
		expect(out).toContain(
			'.sv-color-ui-brand{--sv-color:var(--sv-color-ui-brand);--sv-on-color:var(--sv-color-on-ui-brand)}'
		);
	});

	it('adds one colour class per colour with an on- colour, in the base layer', () => {
		expect(css).toContain(
			'@layer sv.base{.sv-color-primary{--sv-color:var(--sv-color-primary);--sv-on-color:var(--sv-color-on-primary)}'
		);
		// Two themes, one class each.
		for (const intent of INTENT_COLORS) expect(css.split(`.sv-color-${intent}{`)).toHaveLength(2);
	});

	it('adds an on- class that swaps a colour and its on- colour', () => {
		expect(css).toContain(
			'.sv-color-on-primary{--sv-color:var(--sv-color-on-primary);--sv-on-color:var(--sv-color-primary)}'
		);
		for (const intent of INTENT_COLORS)
			expect(css.split(`.sv-color-on-${intent}{`)).toHaveLength(2);
		// Neutral roles have no on- colour, so they are not component colours.
		expect(css).not.toContain('.sv-color-surface{');
	});

	it('rejects colour names that are not CSS identifiers', () => {
		const bad = defineTheme({ colors: { 'brand name': 'oklch(0.5 0.1 300)' } }, monolithLight);
		expect(() =>
			themeCss({ themes: { bad }, light: 'bad', dark: 'bad', fallback: 'system' })
		).toThrow(/SV1003\] Invalid colour or variable name "color-brand name"/);
	});

	it('rejects unknown light, dark or fallback names', () => {
		expect(() => themeCss({ themes, light: 'paper', dark, fallback: 'system' })).toThrow(
			/SV1002\] Unknown theme "paper"\. Registered: /
		);
	});
});

describe('themeScript', () => {
	it('only applies stored values from the allowed list', () => {
		const script = themeScript('sv-theme', ['system', dark, light]);
		expect(script).toContain('localStorage.getItem("sv-theme")');
		expect(script).toContain('["system","monolith-dark","monolith-light"].indexOf(t)>-1');
	});

	it('escapes "<" so the script cannot close its own tag', () => {
		expect(themeScript('</script>', [dark])).not.toContain('</script>');
	});
});

describe('themeHead', () => {
	it('adds a validated nonce to both tags', () => {
		expect(themeHead('a{}', 'x()', 'abc123+/=')).toBe(
			'<style id="sv-theme" nonce="abc123+/=">a{}</style><script nonce="abc123+/=">x()</script>'
		);
		expect(() => themeHead('a{}', '', '" onload="x')).toThrow(/SV1006\] Invalid nonce/);
	});

	it('omits the script when there is none', () => {
		expect(themeHead('a{}', '')).toBe('<style id="sv-theme">a{}</style>');
	});
});
