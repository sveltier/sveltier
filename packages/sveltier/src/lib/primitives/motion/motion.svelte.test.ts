import type { TransitionConfig } from 'svelte/transition';
import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import MotionHarness from '../../../tests/fixtures/MotionHarness.svelte';
import { monolithLight } from '../../themes/monolith.js';
import { grow, motion, move, pop, rise, spring } from './motion.js';

const scope = () => page.getByTestId('scope').element() as HTMLElement;

describe('motion', () => {
	it('reads the timing of the theme in scope', async () => {
		await render(MotionHarness);
		expect(motion(scope())).toEqual({
			fast: 144,
			normal: 233,
			slow: 377,
			slower: 610,
			loop: 1618,
			ease: monolithLight.variables.ease
		});
	});

	it('follows reduced motion through the tokens', async () => {
		await render(MotionHarness);
		scope().style.setProperty('--sv-duration-normal', '0.01ms');
		expect(motion(scope()).normal).toBeCloseTo(0.01, 5);
		expect(rise(scope()).duration).toBeCloseTo(0.01, 5);
	});

	it('builds transitions that move only opacity and transform', async () => {
		await render(MotionHarness);
		const config = rise(scope());
		expect(config.duration).toBe(233);
		expect(config.css?.(0, 1)).toBe('opacity: 0; transform: translateY(8px)');
		expect(config.css?.(1, 0)).toBe('opacity: 1; transform: translateY(0px)');
		expect(pop(scope(), { scale: 0.9 }).css?.(0, 1)).toBe('opacity: 0; transform: scale(0.9)');
	});

	it('grows out of a source, or pops in place without one', async () => {
		// Shown, so the scope has a box to grow.
		await render(MotionHarness, { shown: true });
		const box = scope().getBoundingClientRect();
		const start = (config: () => TransitionConfig) => config().css?.(0, 1);
		expect(start(grow(scope()))).toBe(
			'opacity: 0; transform-origin: center; transform: scale(0.944)'
		);
		// A point has no size: it grows from 38.2%, about that point.
		expect(start(grow(scope(), { from: () => ({ x: box.x + 10, y: box.y + 4 }) }))).toBe(
			'opacity: 0; transform-origin: 10px 4px; transform: scale(0.382)'
		);
		// An element that is gone has no box: it pops in place.
		const gone = document.createElement('button');
		expect(start(grow(scope(), { from: () => gone }))).toContain('transform-origin: center');
		expect(grow(scope(), { duration: 89 })().duration).toBe(89);
	});

	it('goes quicker than it comes', async () => {
		await render(MotionHarness, { shown: true });
		expect(grow(scope())({ direction: 'in' }).duration).toBe(233);
		expect(grow(scope())({ direction: 'out' }).duration).toBe(144);
		expect(grow(scope(), { duration: 89 })({ direction: 'out' }).duration).toBe(89);
	});

	it('moves an item from its old box, or not at all with no duration', async () => {
		await render(MotionHarness);
		const rects = { from: new DOMRect(0, 40, 10, 10), to: new DOMRect(5, 0, 10, 10) };
		const config = move(scope(), rects);
		expect(config.duration).toBe(233);
		expect(config.css?.(0, 1)).toBe('transform: translate(-5px, 40px)');
		expect(config.css?.(1, 0)).toBe('transform: translate(0px, 0px)');
		expect(move(scope(), rects, { duration: 0 })).toEqual({});
	});

	it('runs as a Svelte transition in and out', async () => {
		const screen = await render(MotionHarness, { shown: true });
		await expect.element(page.getByTestId('card')).toBeVisible();
		await screen.rerender({ shown: false });
		await expect.element(page.getByTestId('card')).not.toBeInTheDocument();
	});
});

describe('spring', () => {
	it('moves toward its target over time', async () => {
		const value = spring(0, 'snappy');
		value.target = 100;
		expect(value.current).toBeLessThan(100);
		await expect.poll(() => value.current, { timeout: 3000 }).toBeCloseTo(100, 0);
	});
});
