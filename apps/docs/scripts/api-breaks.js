// Compares two API reports (packages/sveltier/api.md) for a pull request. A name that is in the
// base report and gone from this one breaks code that uses it, so it needs a breaking bump: a
// `major` changeset from 1.0, a `minor` one before. A row whose type changed is listed for a person
// to read, since a wider type breaks nothing and a narrower one does. Any change needs a changeset.
//
//   node apps/docs/scripts/api-breaks.js <base api.md> <api.md> <base package.json> [added changesets...]
//
// A release pull request turns the changesets into the version in package.json, so a version that
// differs from the base counts as a changeset of that bump.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Every row of a report by where it is: `Values/Button`, `Types/ButtonProps/variant`,
 * `CSS custom properties/--sv-space-8`, `Error codes/SV1001`. The value is the row as written.
 * @param {string} report
 * @returns {Map<string, string>}
 */
export function rows(report) {
	const found = new Map();
	let section = '';
	let type = '';
	for (const line of report.split(/\r?\n/)) {
		if (line.startsWith('## ')) [section, type] = [line.slice(3), ''];
		else if (line.startsWith('### ')) type = line.slice(4);
		const name = /^- `([^`]+)`/.exec(line)?.[1];
		if (name) found.set([section, type, name].filter(Boolean).join('/'), line);
	}
	return found;
}

/**
 * What changed between two reports: the names that went away, the rows that changed, and
 * whether anything changed at all.
 * @param {string} base
 * @param {string} head
 */
export function compare(base, head) {
	const before = rows(base);
	const after = rows(head);
	const removed = [...before.keys()].filter((key) => !after.has(key));
	const changed = [...before.keys()].filter(
		(key) => after.has(key) && after.get(key) !== before.get(key)
	);
	const added = [...after.keys()].filter((key) => !before.has(key));
	return { removed, changed, changes: removed.length + changed.length + added.length > 0 };
}

const BUMPS = ['patch', 'minor', 'major'];

/**
 * The bump from one version to the next, or `undefined` when they are the same.
 * @param {string} from
 * @param {string} to
 * @returns {'patch' | 'minor' | 'major' | undefined}
 */
export function release(from, to) {
	if (from === to) return undefined;
	const [a = 0, b = 0] = from.split('.').map(Number);
	const [c = 0, d = 0] = to.split('.').map(Number);
	if (c !== a) return 'major';
	return d !== b ? 'minor' : 'patch';
}

/**
 * The largest bump a changeset asks of `@sveltier/ui`, or `undefined` when it names none.
 * @param {string} changeset
 * @returns {'patch' | 'minor' | 'major' | undefined}
 */
export function bump(changeset) {
	const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(changeset)?.[1] ?? '';
	const levels = Array.from(
		front.matchAll(/^\s*['"]@sveltier\/ui['"]\s*:\s*(patch|minor|major)\s*$/gm),
		([, level]) => BUMPS.indexOf(level)
	);
	return levels.length ? BUMPS[Math.max(...levels)] : undefined;
}

/**
 * The problems with a pull request's API change, as messages; none when it may go in.
 * @param {{ base: string, head: string, version: string, baseVersion?: string, changesets: string[] }} input
 * @returns {{ errors: string[], notices: string[] }}
 */
export function check({ base, head, version, baseVersion = version, changesets }) {
	const { removed, changed, changes } = compare(base, head);
	const errors = [];
	const notices = changed.map((key) => `Changed: ${key}. Does this break code that uses it?`);
	if (!changes) return { errors, notices };
	const released = release(baseVersion, version);
	if (changesets.length === 0 && !released) {
		errors.push('This pull request changes the public API. Add a changeset: pnpm changeset.');
	}
	if (removed.length) {
		const breaking = baseVersion.startsWith('0.') ? 'minor' : 'major';
		const asked = [...changesets.map(bump), released].filter(Boolean);
		if (!asked.some((level) => BUMPS.indexOf(level) >= BUMPS.indexOf(breaking))) {
			errors.push(
				`These names are gone from the public API, which breaks code that uses them: ${removed.join(', ')}. ` +
					`Keep them working, marked @deprecated with the new name and a dev warning, or add a '${breaking}' changeset.`
			);
		}
	}
	return { errors, notices };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const [basePath, headPath, basePackage, ...changesetPaths] = process.argv.slice(2);
	if (!basePath || !headPath || !basePackage) {
		console.error(
			'Usage: node api-breaks.js <base api.md> <api.md> <base package.json> [changeset files...]'
		);
		process.exit(2);
	}
	const pkg = new URL('../../../packages/sveltier/package.json', import.meta.url);
	const versionOf = (path) => JSON.parse(readFileSync(path, 'utf8')).version;
	const { errors, notices } = check({
		base: readFileSync(basePath, 'utf8'),
		head: readFileSync(headPath, 'utf8'),
		version: versionOf(pkg),
		baseVersion: versionOf(basePackage),
		changesets: changesetPaths.map((path) => readFileSync(path, 'utf8'))
	});
	for (const notice of notices) console.log(`::notice file=packages/sveltier/api.md::${notice}`);
	for (const error of errors) console.log(`::error file=packages/sveltier/api.md::${error}`);
	process.exit(errors.length ? 1 : 0);
}
