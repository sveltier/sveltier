import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import SegmentedControl from './SegmentedControl.svelte';

// Runs in Node: the markup the server sends.
describe('SegmentedControl on the server', () => {
	it('renders a radio group with the checked option', () => {
		const { body } = render(SegmentedControl, {
			props: {
				'aria-label': 'View',
				options: [
					{ value: 'list', label: 'List' },
					{ value: 'grid', label: 'Grid' }
				],
				value: 'grid'
			}
		});
		expect(body).toContain('role="radiogroup"');
		expect(body.match(/role="radio"/g)).toHaveLength(2);
		expect(body).toMatch(/aria-checked="true"[^>]*>\s*Grid/);
	});

	it('links a label and a hint to the group', () => {
		const { body } = render(SegmentedControl, {
			props: {
				label: 'View',
				hint: 'Applies to every list',
				options: [{ value: 'list', label: 'List' }]
			}
		});
		const labelId = body.match(/<span class="sv-field__label" id="([^"]+)"/)![1];
		const hintId = body.match(/<p class="sv-field__hint" id="([^"]+)"/)![1];
		expect(body).toContain(`aria-labelledby="${labelId}"`);
		expect(body).toContain(`aria-describedby="${hintId}"`);
	});
});
