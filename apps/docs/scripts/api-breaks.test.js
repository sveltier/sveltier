// Run with: node --test apps/docs/scripts/api-breaks.test.js
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { bump, check, compare, release, rows } from './api-breaks.js';

const BASE = `# @sveltier/ui API report

## Values

- \`Button\`: \`Component<ButtonProps, {}, "ref">\`

## Types

### ButtonProps

- \`variant\`: \`'flat' | 'text'\` = \`'flat'\`
- \`loading\`: \`boolean\` = \`false\`

## CSS custom properties

- \`--sv-space-8\`

## Error codes

- \`SV1001\` (error): The root ThemeProvider has no themes
`;

const changeset = (level) => `---\n'@sveltier/ui': ${level}\n---\n\nWhat changed.\n`;

describe('rows', () => {
	it('keys every row by its section, its type and its name', () => {
		assert.deepEqual(
			[...rows(BASE).keys()],
			[
				'Values/Button',
				'Types/ButtonProps/variant',
				'Types/ButtonProps/loading',
				'CSS custom properties/--sv-space-8',
				'Error codes/SV1001'
			]
		);
	});
});

describe('compare', () => {
	it('finds no change in the same report', () => {
		assert.equal(compare(BASE, BASE).changes, false);
	});

	it('tells a removed name from a changed row', () => {
		const head = BASE.replace("'flat' | 'text'", "'flat' | 'text' | 'tonal'").replace(
			'- `--sv-space-8`\n',
			''
		);
		const { removed, changed } = compare(BASE, head);
		assert.deepEqual(removed, ['CSS custom properties/--sv-space-8']);
		assert.deepEqual(changed, ['Types/ButtonProps/variant']);
	});
});

describe('bump', () => {
	it('reads the level a changeset asks of the package', () => {
		assert.equal(bump(changeset('major')), 'major');
		assert.equal(bump('---\n"@sveltier/ui": patch\n---\n'), 'patch');
		assert.equal(bump('No front matter'), undefined);
	});
});

describe('release', () => {
	it('reads the bump between two versions', () => {
		assert.equal(release('0.2.0', '1.0.0'), 'major');
		assert.equal(release('1.0.0', '1.1.0'), 'minor');
		assert.equal(release('1.1.0', '1.1.1'), 'patch');
		assert.equal(release('1.1.1', '1.1.1'), undefined);
	});
});

describe('check', () => {
	const removedProp = BASE.replace('- `loading`: `boolean` = `false`\n', '');

	it('passes a report that did not change, with no changeset', () => {
		assert.deepEqual(check({ base: BASE, head: BASE, version: '1.0.0', changesets: [] }), {
			errors: [],
			notices: []
		});
	});

	it('asks for a changeset when the API changes', () => {
		const head = BASE.replace('## Error codes', '## Error codes\n\n- `SV1002` (error): Unknown');
		const { errors } = check({ base: BASE, head, version: '1.0.0', changesets: [] });
		assert.match(errors[0] ?? '', /Add a changeset/);
	});

	it('asks for a major when a name goes away after 1.0', () => {
		const { errors } = check({
			base: BASE,
			head: removedProp,
			version: '1.2.0',
			changesets: [changeset('minor')]
		});
		assert.match(errors[0] ?? '', /Types\/ButtonProps\/loading.*'major' changeset/);
		assert.deepEqual(
			check({ base: BASE, head: removedProp, version: '1.2.0', changesets: [changeset('major')] })
				.errors,
			[]
		);
	});

	it('takes a minor for a removed name before 1.0', () => {
		const result = check({
			base: BASE,
			head: removedProp,
			version: '0.2.0',
			changesets: [changeset('minor')]
		});
		assert.deepEqual(result.errors, []);
	});

	it('counts a release, whose changesets became the version, as its bump', () => {
		const head = BASE.replace('## Error codes', '## Error codes\n\n- `SV1002` (error): Unknown');
		const release = { base: BASE, version: '1.0.0', baseVersion: '0.2.0', changesets: [] };
		assert.deepEqual(check({ ...release, head }).errors, []);
		assert.deepEqual(check({ ...release, head: removedProp }).errors, []);
		const minor = { ...release, version: '1.1.0', baseVersion: '1.0.0' };
		assert.match(check({ ...minor, head: removedProp }).errors[0] ?? '', /'major' changeset/);
	});

	it('lists a changed row as a notice, not an error', () => {
		const head = BASE.replace("'flat' | 'text'", "'flat' | 'text' | 'tonal'");
		const result = check({ base: BASE, head, version: '1.0.0', changesets: [changeset('minor')] });
		assert.deepEqual(result.errors, []);
		assert.match(result.notices[0] ?? '', /Types\/ButtonProps\/variant/);
	});
});
