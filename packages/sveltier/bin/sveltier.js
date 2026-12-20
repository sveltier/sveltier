#!/usr/bin/env node
// The `sveltier` command of @sveltier/ui. Installed with the package, so `npx sveltier init`
// runs the version the app uses, offline, and `npx sveltier check` checks the app's UI.
import { check } from './check.js';
import { design, init } from './init.js';

const HELP = `Usage: npx sveltier init    (in the app's folder)
       npx sveltier check [--url http://localhost:5173] [--pages settings,about] [--json]

init

Points this app's coding agents at the docs of the installed @sveltier/ui:
  - writes a Sveltier section into the app's AGENTS.md (replaced in place on later runs),
  - adds an import of it to CLAUDE.md, the app's and the repository root's, where there is one,
  - installs the skill in .claude/skills/sveltier: the repository root's .claude, or the
    app's when the root has none,
  - sets up UIProvider with the Monolith theme pack in the root layout when it has none
    (src/routes/+layout.svelte, written if missing); a layout it cannot change safely is
    left as it is, with what to do,
  - writes DESIGN.md, the look of the theme pack, when the root layout uses one as it ships;
    themes of the app's own get none, and a DESIGN.md of the app's own stays as it is.
In a workspace, run it in the app's folder (pnpm --filter <app> exec sveltier init): it finds
the repository root above it and writes each path from where it is read.

check
Reports what keeps the app's UI from following the theme and working for everyone:
  - in src/: colours typed by hand, spacing off the scale, Svelte 4 syntax, a root layout
    without UIProvider, and markup a component already makes (hints),
  - with --url, the running app's pages (start it first, as with pnpm dev), in the app's Playwright (Chromium): axe (when the app
    has axe-core), parts that stay light in dark mode, a page wider than a phone, focus without
    a visible ring, console errors and Sveltier warnings, in light and dark at 375 and 1280 px,
    with a screenshot of each view in .sveltier/check.
Pages are the routes without parameters, or those given with --pages (a path with no leading
slash works too, which Git Bash would rewrite). Exits with 1 on errors; --json for tools.
A line holding sveltier-check-ignore, or the line below it, is left out.`;

const [command] = process.argv.slice(2);

if (command === 'check') {
	const { output, failed } = await check(process.cwd(), process.argv.slice(3));
	console.log(output);
	process.exit(failed ? 1 : 0);
} else if (command === 'init') {
	for (const line of [...init(process.cwd()), ...design(process.cwd())]) console.log(line);
	console.log('Agents will now read the llms.txt and the docs inside the installed @sveltier/ui.');
} else {
	console.log(HELP);
	process.exit(command === undefined || command === '--help' || command === '-h' ? 0 : 1);
}
