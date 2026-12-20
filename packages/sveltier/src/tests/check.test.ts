import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { check, checkFile, checkSource, format, routes } from '../../bin/check.js';
import { appAxe, checkPages } from '../../bin/check-page.js';

const rules = (code: string, svelte = true) =>
	checkFile(code, svelte).map((f) => `${f.line}:${f.column} ${f.level} ${f.rule}`);

describe('sveltier check: source', () => {
	it('reports colours typed by hand, with the theme colour to use', () => {
		const found = checkFile(
			'<div style="color: #333">x</div>\n<style>\n\t.card { background: white; border: 1px solid rgb(0 0 0 / 10%); }\n</style>',
			true
		);
		expect(found.map((f) => `${f.line}:${f.column} ${f.rule}`)).toEqual([
			'3:22 color-literal',
			'3:47 color-literal',
			'1:20 color-literal'
		]);
		expect(found[0]?.message).toContain('var(--sv-color-surface)');
		expect(found[2]?.message).toContain('var(--sv-color-text)');
	});

	it('leaves theme colours, selectors, relative colours and ignored lines alone', () => {
		const code = `<style>
	.a:not(#add) { color: var(--sv-color-text); background: transparent; }
	.b { background: oklch(from var(--sv-color-primary) l c h / 50%); }
	.c { content: 'white'; font-family: Inter; }
	/* sveltier-check-ignore: the brand colour of a partner */
	.d { color: #ff3e00; }
</style>`;
		expect(rules(code)).toEqual([]);
	});

	it('puts spacing on the scale', () => {
		expect(
			checkFile('.a { padding: 8px 12px; gap: 1px; width: 300px; }', false).map((f) => f.message)
		).toEqual([
			"`8px` in `padding` is on the spacing scale: write var(--sv-space-8), which follows the user's font size.",
			'`12px` in `padding` is off the spacing scale (2, 3, 5, 8, 13, 21, 34, 55, 89, 144 px). Use the nearest step, var(--sv-space-13).'
		]);
	});

	it('reports Svelte 4 syntax with the Svelte 5 form', () => {
		const code = `<script>
	export let name;
	$: twice = name * 2;
	import { createEventDispatcher } from 'svelte';
</script>
<button on:click={go}><slot /></button>`;
		const found = checkFile(code, true).filter((f) => f.rule === 'svelte-4');
		expect(found.map((f) => `${f.line}:${f.column}`)).toEqual([
			'2:2',
			'3:2',
			'4:11',
			'6:9',
			'6:23'
		]);
		expect(found[3]?.message).toContain('write the attribute `onclick={...}`');
	});

	it('hints at components for markup they already make, but not inside scripts or comments', () => {
		const code = `<script>const html = '<table>';</script>
<!-- <select> -->
<table></table>
<input type="date" />
<Table rows={[]} />`;
		expect(rules(code)).toEqual(['3:1 hint component', '4:1 hint component']);
	});

	describe('in an app', () => {
		let app: string;
		beforeEach(() => {
			app = mkdtempSync(join(tmpdir(), 'sveltier-check-'));
		});
		afterEach(() => rmSync(app, { recursive: true, force: true }));
		const write = (path: string, code: string) => {
			mkdirSync(join(app, path, '..'), { recursive: true });
			writeFileSync(join(app, path), code);
		};

		it('reports a root layout without the provider, and every file under src', () => {
			write('src/routes/+layout.svelte', '{@render children()}');
			write('src/routes/+page.svelte', '<p style="color: red">x</p>');
			write('src/app.css', 'body { background: #fafafa; }');
			write('src/lib/x.test.svelte', '<p style="color: red">test</p>');
			const found = checkSource(app);
			expect(found.map((f) => `${f.file} ${f.rule}`).sort()).toEqual([
				'src/app.css color-literal',
				'src/routes/+layout.svelte provider',
				'src/routes/+page.svelte color-literal'
			]);
			expect(found.find((f) => f.rule === 'provider')?.message).toContain('npx sveltier init');
		});

		it('finds the pages that need no parameter', () => {
			for (const page of ['', '(app)/settings/', 'blog/[slug]/', 'about/', '(app)/about/team/'])
				write(`src/routes/${page}+page.svelte`, '');
			expect(routes(app)).toEqual(['/', '/about', '/about/team', '/settings']);
		});

		it('says how to check the pages when it cannot', async () => {
			write('src/routes/+layout.svelte', '<UIProvider>{@render children()}</UIProvider>');
			const { output, failed } = await check(app, []);
			expect(failed).toBe(false);
			expect(output).toContain('sveltier check: 0 errors, 0 warnings, 0 hints');
			expect(output).toContain('Pages not checked: the app has no Playwright.');
		});

		it('fails on errors and writes JSON when asked', async () => {
			write('src/routes/+page.svelte', '<p style="color: red">x</p>');
			const { output, failed } = await check(app, ['--json']);
			expect(failed).toBe(true);
			expect(JSON.parse(output).findings.map((f: { rule: string }) => f.rule)).toContain(
				'color-literal'
			);
		});
	});

	it('formats findings by file', () => {
		expect(
			format([
				{ level: 'hint', rule: 'component', message: 'h', file: 'a.svelte', line: 3, column: 1 },
				{
					level: 'error',
					rule: 'color-literal',
					message: 'e',
					file: 'a.svelte',
					line: 9,
					column: 2
				}
			])
		).toBe(
			'sveltier check: 1 error, 0 warnings, 1 hint\n\na.svelte\n  9:2  error  color-literal  e\n  3:1  hint  component  h'
		);
	});
});

describe('sveltier check: pages', () => {
	const BAD = `<!doctype html><html lang="en"><head><title>Bad</title><style>
	@media (prefers-color-scheme: dark) { :root { color-scheme: dark; background: #111; color: #eee; } }
	.card { background: #fff; color: #111; block-size: 200px; }
	.wide { inline-size: 600px; }
	button:focus { outline: none; }
</style></head><body><main>
	<div class="card">A card</div>
	<div class="wide">Wide</div>
	<button>Go</button>
	<img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">
	<script>console.error('boom')</script>
</main></body></html>`;
	const GOOD = `<!doctype html><html lang="en"><head><title>Good</title><style>
	@media (prefers-color-scheme: dark) { :root { color-scheme: dark; background: #111; color: #eee; } }
	button:focus-visible { outline: 2px solid currentColor; }
</style></head><body><main><h1>Fine</h1><button>Go</button></main></body></html>`;
	let server: Server;
	let url: string;
	let out: string;

	beforeAll(async () => {
		server = createServer((req, res) => {
			const body = req.url === '/bad' ? BAD : req.url === '/' ? GOOD : undefined;
			res.writeHead(body ? 200 : 404, { 'content-type': 'text/html' }).end(body ?? 'Not found');
		});
		await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
		url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
		out = mkdtempSync(join(tmpdir(), 'sveltier-shots-'));
	});
	afterAll(() => {
		server.close();
		rmSync(out, { recursive: true, force: true });
	});

	it('reports what an agent cannot see, and screenshots each view', async () => {
		const axe = appAxe(join(import.meta.dirname, '..', '..', '..', '..', 'apps', 'docs'));
		expect(axe).toBeTruthy();
		const { findings, shots } = await checkPages({
			url,
			pages: ['/', '/bad', '/missing'],
			chromium,
			axe,
			out
		});
		const by = (page: string) => findings.filter((f) => f.page === page).map((f) => f.rule);
		expect(by('/')).toEqual([]);
		expect(new Set(by('/bad'))).toEqual(
			new Set(['console', 'axe image-alt', 'dark-mode', 'focus', 'overflow'])
		);
		expect(findings.find((f) => f.rule === 'dark-mode')?.message).toContain('div.card "A card"');
		expect(findings.find((f) => f.rule === 'overflow')?.message).toContain(
			'div.wide "Wide" is 608 px wide'
		);
		expect(findings.find((f) => f.rule === 'focus')?.message).toContain('button "Go"');
		expect(by('/missing')).toEqual(['page']);
		expect(shots.map((s) => s.slice(out.length + 1))).toEqual([
			'home-light-1280.png',
			'home-light-375.png',
			'home-dark-1280.png',
			'home-dark-375.png',
			'bad-light-1280.png',
			'bad-light-375.png',
			'bad-dark-1280.png',
			'bad-dark-375.png'
		]);
		expect(
			readFileSync(shots[0] ?? '')
				.subarray(1, 4)
				.toString()
		).toBe('PNG');
	}, 120_000);
});
