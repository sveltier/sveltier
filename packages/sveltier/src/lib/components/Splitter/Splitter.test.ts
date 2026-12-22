import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import Splitter from './Splitter.svelte';

// Runs in Node: the markup the server sends before any script runs.
describe('Splitter on the server', () => {
	it('renders a focusable separator with its name, its value and its bounds', () => {
		const { body } = render(Splitter, {
			props: { label: 'Sidebar', value: 240, min: 180, max: 480 }
		});
		expect(body).toMatch(/<div[^>]*role="separator"/);
		expect(body).toContain('tabindex="0"');
		expect(body).toContain('aria-label="Sidebar"');
		expect(body).toContain('aria-orientation="vertical"');
		expect(body).toContain('aria-valuenow="240"');
		expect(body).toContain('aria-valuemin="180"');
		expect(body).toContain('aria-valuemax="480"');
		expect(body).toContain('sv-splitter--vertical');
	});

	it('starts at min, and keeps a value outside the bounds inside them', () => {
		const unset = render(Splitter, { props: { label: 'Sidebar', min: 180, max: 480 } }).body;
		expect(unset).toContain('aria-valuenow="180"');
		const beyond = render(Splitter, { props: { label: 'Sidebar', value: 900, max: 480 } }).body;
		expect(beyond).toContain('aria-valuenow="480"');
	});

	it('lies between rows when horizontal, and takes no focus when disabled', () => {
		const { body } = render(Splitter, {
			props: { label: 'Log', max: 300, orientation: 'horizontal', disabled: true }
		});
		expect(body).not.toContain('aria-orientation');
		expect(body).not.toContain('sv-splitter--vertical');
		expect(body).not.toContain('tabindex');
		expect(body).toContain('aria-disabled="true"');
	});
});
