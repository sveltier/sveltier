import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { agentsBlock, design, END, init, START, withBlock } from '../../bin/init.js';

// `npx sveltier init` in a fresh app folder: what it writes, and that a second run changes
// nothing but its own block.
const BIN = join(import.meta.dirname, '..', '..', 'bin', 'sveltier.js');
let app: string;
const read = (name: string) => readFileSync(join(app, name), 'utf8');
/** The root layout of a new SvelteKit app, as `sv create` writes it. */
const SVELTEKIT_LAYOUT = `<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
`;

beforeEach(() => {
	app = mkdtempSync(join(tmpdir(), 'sveltier-init-'));
});

afterEach(() => {
	rmSync(app, { recursive: true, force: true });
});

describe('sveltier init', () => {
	it('creates AGENTS.md pointing at the docs in the package', () => {
		expect(init(app)).toEqual(['Created AGENTS.md.']);
		const text = read('AGENTS.md');
		expect(text.startsWith(START)).toBe(true);
		expect(text.trimEnd().endsWith(END)).toBe(true);
		expect(text).toContain('node_modules/@sveltier/ui/llms.txt');
		expect(text).toContain('Never write `export let`');
	});

	it('keeps what an AGENTS.md already says and replaces only its own block', () => {
		writeFileSync(join(app, 'AGENTS.md'), '# Project\n\nUse pnpm.\n');
		init(app);
		expect(read('AGENTS.md')).toBe(`# Project\n\nUse pnpm.\n\n${agentsBlock()}\n`);

		const stale = read('AGENTS.md').replace('Svelte 5 only', 'Svelte 4 too') + '\n## Later\n';
		writeFileSync(join(app, 'AGENTS.md'), stale);
		expect(init(app)).toEqual(['Updated the Sveltier section of AGENTS.md.']);
		expect(read('AGENTS.md')).toBe(`# Project\n\nUse pnpm.\n\n${agentsBlock()}\n\n## Later\n`);
		expect(init(app)).toEqual(['AGENTS.md is up to date.']);
	});

	it('lets CLAUDE.md import AGENTS.md, once', () => {
		writeFileSync(join(app, 'CLAUDE.md'), '# Notes\n');
		expect(init(app)).toContain('Added @AGENTS.md to CLAUDE.md.');
		expect(read('CLAUDE.md')).toBe('# Notes\n\n@AGENTS.md\n');
		expect(init(app)).not.toContain('Added @AGENTS.md to CLAUDE.md.');
	});

	it('installs the skill only where the app has a .claude folder', () => {
		init(app);
		expect(existsSync(join(app, '.claude'))).toBe(false);
		mkdirSync(join(app, '.claude'));
		expect(init(app)).toContain('Installed the skill in .claude/skills/sveltier/SKILL.md.');
		expect(read('.claude/skills/sveltier/SKILL.md')).toMatch(/^---\nname: sveltier\n/);
	});

	it('reaches the root of a workspace when the app sits in a folder of it', () => {
		// A pnpm workspace: CLAUDE.md and .claude at the root, the app in web/ with its own
		// node_modules, as pnpm installs it.
		mkdirSync(join(app, '.git'));
		writeFileSync(join(app, 'pnpm-workspace.yaml'), "packages:\n  - 'web'\n");
		writeFileSync(join(app, 'CLAUDE.md'), '# Workspace\n');
		mkdirSync(join(app, '.claude'));
		const web = join(app, 'web');
		mkdirSync(join(web, 'node_modules', '@sveltier', 'ui'), { recursive: true });
		writeFileSync(join(web, 'node_modules', '@sveltier', 'ui', 'package.json'), '{}');

		expect(init(web)).toEqual([
			'Created web/AGENTS.md.',
			'Added @web/AGENTS.md to CLAUDE.md.',
			'Installed the skill in .claude/skills/sveltier/SKILL.md.'
		]);
		const agents = read('web/AGENTS.md');
		expect(agents).toContain("Paths here are relative to `web/`, the app's folder.");
		expect(agents).toContain('`node_modules/@sveltier/ui/llms.txt`');
		expect(read('CLAUDE.md')).toBe('# Workspace\n\n@web/AGENTS.md\n');
		// Read from the root, the skill's paths start with the app's folder.
		const skill = read('.claude/skills/sveltier/SKILL.md');
		expect(skill).toContain('`web/node_modules/@sveltier/ui/llms.txt`');
		expect(skill).not.toMatch(/[^/]node_modules\/@sveltier\/ui\/llms/);

		expect(init(web)).toEqual([
			'web/AGENTS.md is up to date.',
			'.claude/skills/sveltier/SKILL.md is up to date.'
		]);
	});

	it('installs one copy of the skill, at the root, when the app has a .claude of its own', () => {
		// Another tool made web/.claude for its own skill.
		mkdirSync(join(app, '.git'));
		mkdirSync(join(app, '.claude'));
		const web = join(app, 'web');
		mkdirSync(join(web, '.claude'), { recursive: true });

		expect(init(web)).toEqual([
			'Created web/AGENTS.md.',
			'Installed the skill in .claude/skills/sveltier/SKILL.md.'
		]);
		expect(existsSync(join(web, '.claude', 'skills', 'sveltier'))).toBe(false);

		// A copy an earlier init left in the app's folder is named, not deleted.
		mkdirSync(join(web, '.claude', 'skills', 'sveltier'), { recursive: true });
		writeFileSync(join(web, '.claude', 'skills', 'sveltier', 'SKILL.md'), '---\nname: sveltier\n');
		expect(init(web)).toEqual([
			'web/AGENTS.md is up to date.',
			'.claude/skills/sveltier/SKILL.md is up to date.',
			'web/.claude/skills/sveltier is a second copy of the skill: delete it, so agents find one.'
		]);
		expect(existsSync(join(web, '.claude', 'skills', 'sveltier', 'SKILL.md'))).toBe(true);
	});

	it('installs the skill in the app when only the app has a .claude', () => {
		mkdirSync(join(app, '.git'));
		const web = join(app, 'web');
		mkdirSync(join(web, '.claude'), { recursive: true });
		expect(init(web)).toContain('Installed the skill in web/.claude/skills/sveltier/SKILL.md.');
		expect(read('web/.claude/skills/sveltier/SKILL.md')).toContain(
			'`node_modules/@sveltier/ui/llms.txt`'
		);
	});

	it('finds a package hoisted to the workspace root', () => {
		mkdirSync(join(app, '.git'));
		mkdirSync(join(app, 'node_modules', '@sveltier', 'ui'), { recursive: true });
		writeFileSync(join(app, 'node_modules', '@sveltier', 'ui', 'package.json'), '{}');
		const site = join(app, 'apps', 'site');
		mkdirSync(site, { recursive: true });
		init(site);
		expect(read('apps/site/AGENTS.md')).toContain('`../../node_modules/@sveltier/ui/llms.txt`');
	});

	it('sets up UIProvider in the root layout a new SvelteKit app has, once', () => {
		mkdirSync(join(app, 'src', 'routes'), { recursive: true });
		const layout = join(app, 'src', 'routes', '+layout.svelte');
		writeFileSync(layout, SVELTEKIT_LAYOUT);
		expect(init(app)).toContain(
			'Set up UIProvider with the Monolith theme pack in src/routes/+layout.svelte. To use another pack, change themes={monolith} there.'
		);
		expect(readFileSync(layout, 'utf8')).toBe(`<script lang="ts">
	import { UIProvider } from '@sveltier/ui';
	import { monolith } from '@sveltier/ui/themes/monolith';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<UIProvider themes={monolith}>
	{@render children()}
</UIProvider>
`);
		expect(init(app).join(' ')).not.toContain('UIProvider');
	});

	it('wraps children rendered on the same line as other markup', () => {
		mkdirSync(join(app, 'src', 'routes'), { recursive: true });
		const layout = join(app, 'src', 'routes', '+layout.svelte');
		writeFileSync(
			layout,
			'<script>let { children } = $props();</script><main>{@render children?.()}</main>'
		);
		init(app);
		expect(readFileSync(layout, 'utf8')).toBe(
			"<script>\n\timport { UIProvider } from '@sveltier/ui';\n\timport { monolith } from '@sveltier/ui/themes/monolith';\n\tlet { children } = $props();</script><main><UIProvider themes={monolith}>{@render children?.()}</UIProvider></main>"
		);
	});

	it('keeps Windows line ends', () => {
		mkdirSync(join(app, 'src', 'routes'), { recursive: true });
		const layout = join(app, 'src', 'routes', '+layout.svelte');
		writeFileSync(
			layout,
			'<script>\r\n\tlet { children } = $props();\r\n</script>\r\n\r\n{@render children()}\r\n'
		);
		init(app);
		const code = readFileSync(layout, 'utf8');
		expect(code.replace(/\r\n/g, '')).not.toContain('\n');
		expect(code).toContain(
			'<UIProvider themes={monolith}>\r\n\t{@render children()}\r\n</UIProvider>\r\n'
		);
	});

	it('writes a root layout with the provider in a SvelteKit app that has none', () => {
		mkdirSync(join(app, 'src', 'routes'), { recursive: true });
		expect(init(app)).toContain(
			'Created src/routes/+layout.svelte with UIProvider and the Monolith theme pack.'
		);
		const code = read('src/routes/+layout.svelte');
		expect(code).toContain("import { monolith } from '@sveltier/ui/themes/monolith';");
		expect(code).toContain('<UIProvider themes={monolith}>\n\t{@render children()}\n</UIProvider>');
	});

	it('leaves a layout it cannot change safely, and says what to do', () => {
		mkdirSync(join(app, 'src', 'routes'), { recursive: true });
		const layout = join(app, 'src', 'routes', '+layout.svelte');
		const code =
			'<script>let { children, monolith } = $props();</script>{#if monolith}{@render children()}{:else}{@render children()}{/if}';
		writeFileSync(layout, code);
		expect(init(app)).toContain(
			'src/routes/+layout.svelte has no UIProvider yet: wrap the app in <UIProvider themes={monolith}> there, once (llms.txt, Setup).'
		);
		expect(readFileSync(layout, 'utf8')).toBe(code);
	});

	it('leaves a layout that already has a provider as it is', () => {
		mkdirSync(join(app, 'src', 'routes'), { recursive: true });
		const layout = join(app, 'src', 'routes', '+layout.svelte');
		const code = '<UIProvider themes={heritage}>{@render children()}</UIProvider>';
		writeFileSync(layout, code);
		expect(init(app).join(' ')).not.toContain('UIProvider');
		expect(readFileSync(layout, 'utf8')).toBe(code);
	});

	it('does not touch the root component of a Vite app, and says what to do', () => {
		mkdirSync(join(app, 'src'), { recursive: true });
		writeFileSync(join(app, 'src', 'App.svelte'), '<h1>Hello</h1>');
		expect(init(app)).toContain(
			'src/App.svelte has no UIProvider yet: wrap the app in <UIProvider themes={monolith}> there, once (llms.txt, Setup).'
		);
		expect(read('src/App.svelte')).toBe('<h1>Hello</h1>');
	});

	it('appends to an empty file without leading blank lines', () => {
		expect(withBlock('', 'B')).toBe('B\n');
		expect(withBlock('\n\n', 'B')).toBe('B\n');
	});

	it('runs as a command', () => {
		const output = execFileSync(process.execPath, [BIN, 'init'], { cwd: app, encoding: 'utf8' });
		expect(output).toContain('Created AGENTS.md.');
		expect(execFileSync(process.execPath, [BIN, '--help'], { encoding: 'utf8' })).toContain(
			'Usage: npx sveltier init'
		);
	});
});

describe('sveltier init: DESIGN.md', () => {
	// A stand-in for the installed package, with the DESIGN.md of two packs.
	let source: string;
	const pack = (name: string) =>
		`---\nversion: alpha\nname: "Sveltier ${name}"\n---\n\n# ${name}\n`;
	const layout = (code: string) => {
		mkdirSync(join(app, 'src', 'routes'), { recursive: true });
		writeFileSync(join(app, 'src', 'routes', '+layout.svelte'), code);
	};

	beforeEach(() => {
		source = mkdtempSync(join(tmpdir(), 'sveltier-package-'));
		mkdirSync(join(source, 'design'));
		writeFileSync(join(source, 'design', 'monolith.md'), pack('Monolith'));
		writeFileSync(join(source, 'design', 'heritage.md'), pack('Heritage'));
	});

	afterEach(() => {
		rmSync(source, { recursive: true, force: true });
	});

	it('describes the pack init set up in a new app', () => {
		layout(SVELTEKIT_LAYOUT);
		init(app);
		expect(design(app, source)).toEqual(['Created DESIGN.md from the Monolith theme pack.']);
	});

	/** A root layout that hands the provider a pack as it ships. */
	const shipped = (id: string) =>
		`<script>
	import { UIProvider } from '@sveltier/ui';
	import { ${id} } from '@sveltier/ui/themes/${id}';
</script>

<UIProvider themes={${id}}>{@render children()}</UIProvider>
`;

	it('writes the DESIGN.md of the pack the root layout uses as it ships', () => {
		layout(shipped('heritage'));
		expect(design(app, source)).toEqual(['Created DESIGN.md from the Heritage theme pack.']);
		expect(read('DESIGN.md')).toBe(pack('Heritage'));
		expect(design(app, source)).toEqual(['DESIGN.md is up to date.']);
	});

	it('takes Monolith in an app with no provider yet, as the setup adds it', () => {
		expect(design(app, source)).toEqual(['Created DESIGN.md from the Monolith theme pack.']);
		expect(read('DESIGN.md')).toBe(pack('Monolith'));
	});

	it('follows a change of pack', () => {
		design(app, source);
		layout(shipped('heritage'));
		expect(design(app, source)).toEqual(['Updated DESIGN.md from the Heritage theme pack.']);
		expect(read('DESIGN.md')).toBe(pack('Heritage'));
	});

	it("writes none for themes of the app's own, which a pack's would misdescribe", () => {
		// defineTheme over Monolith, kept in a module of the app's.
		layout(`<script>
	import { UIProvider } from '@sveltier/ui';
	import { themes } from '$lib/themes';
</script>

<UIProvider {themes}>{@render children()}</UIProvider>
`);
		const [line] = design(app, source);
		expect(line).toMatch(/^No DESIGN\.md: the app's themes are its own/);
		expect(existsSync(join(app, 'DESIGN.md'))).toBe(false);

		// The name of a pack, given to a theme of the app's.
		layout(`<script>
	import { monolith } from '$lib/themes';
</script>

<UIProvider themes={monolith}>…</UIProvider>
`);
		expect(design(app, source)[0]).toMatch(/^No DESIGN\.md/);
		expect(existsSync(join(app, 'DESIGN.md'))).toBe(false);
	});

	it('leaves a DESIGN.md it wrote for a pack and says it no longer fits', () => {
		design(app, source);
		layout(
			'<UIProvider themes={{ ...monolith, brand: defineTheme(monolithLight, {}) }}>…</UIProvider>'
		);
		expect(design(app, source)).toEqual([
			"DESIGN.md describes the Monolith pack as it ships, but the app's themes are its own: edit it to match them, or delete it."
		]);
		expect(read('DESIGN.md')).toBe(pack('Monolith'));
	});

	it('keeps a DESIGN.md the app wrote itself', () => {
		writeFileSync(join(app, 'DESIGN.md'), '# Our look\n');
		const [line] = design(app, source);
		expect(line).toMatch(
			/^DESIGN\.md is the app's own, so it stays as it is\. The Monolith pack's is in .*design\/monolith\.md\.$/
		);
		expect(read('DESIGN.md')).toBe('# Our look\n');
	});

	it('does nothing with a package that has no DESIGN.md', () => {
		rmSync(join(source, 'design'), { recursive: true });
		expect(design(app, source)).toEqual([]);
		expect(existsSync(join(app, 'DESIGN.md'))).toBe(false);
	});
});
