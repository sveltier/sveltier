#!/usr/bin/env node
// The `sveltier` command of @sveltier/ui. Installed with the package, so `npx sveltier init`
// runs the version the app uses, offline.
import { design, init } from './init.js';

const HELP = `Usage: npx sveltier init   (in the app's folder)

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
the repository root above it and writes each path from where it is read.`;

const [command] = process.argv.slice(2);

if (command === 'init') {
	for (const line of [...init(process.cwd()), ...design(process.cwd())]) console.log(line);
	console.log('Agents will now read the llms.txt and the docs inside the installed @sveltier/ui.');
} else {
	console.log(HELP);
	process.exit(command === undefined || command === '--help' || command === '-h' ? 0 : 1);
}
