import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import SheetHarness from '../../../tests/fixtures/SheetHarness.svelte';

const trigger = () => page.getByRole('button', { name: 'Filters' });
const sheet = () => page.getByRole('dialog', { name: 'Filters' });
const panel = () => sheet().element().querySelector('.sv-modal__panel') as HTMLElement;
// The panel's box once its slide-in has finished. Svelte runs the slide on the Web Animations
// API, and a transform read before it applies looks settled, so every animation in the dialog
// is let end first. Under load WebKit can still report a box mid-slide after that, so the tests
// poll the edge the panel ends against.
async function settled() {
	await expect.element(sheet()).toBeVisible();
	const animations = sheet().element().getAnimations({ subtree: true });
	await Promise.all(animations.map((animation) => animation.finished.catch(() => {})));
	await expect
		.poll(() => getComputedStyle(panel()).transform)
		.toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
	return panel().getBoundingClientRect();
}

// A finger on `target` that moves through `points` ([x, y] from where it came down), 16ms apart
// unless `pace` says otherwise, and lets go. Plain events, as desktop Firefox has no TouchEvent.
// Returns whether the sheet kept each move from the browser.
async function swipe(target: Element, points: [number, number][], pace = 16) {
	const fire = (type: string, x: number, y: number) => {
		const event = new Event(type, { bubbles: true, cancelable: true });
		const touches = type === 'touchend' ? [] : [{ clientX: 100 + x, clientY: 100 + y }];
		Object.defineProperty(event, 'touches', { value: touches });
		return !target.dispatchEvent(event);
	};
	fire('touchstart', 0, 0);
	const kept: boolean[] = [];
	for (const [x, y] of points) {
		await new Promise((resolve) => setTimeout(resolve, pace));
		kept.push(fire('touchmove', x, y));
	}
	if (pace > 16) await new Promise((resolve) => setTimeout(resolve, 150));
	fire('touchend', 0, 0);
	return kept;
}
const title = () => panel().querySelector('.sv-modal__title')!;
const body = () => panel().querySelector('.sv-modal__body') as HTMLElement;

describe('Sheet', () => {
	it('opens from its trigger as a modal dialog against the end edge, full height', async () => {
		await render(SheetHarness, { size: 'xs' });
		await trigger().click();
		await settled();
		expect((sheet().element() as HTMLDialogElement).matches(':modal')).toBe(true);
		await expect
			.poll(() => Math.round(panel().getBoundingClientRect().right))
			.toBe(window.innerWidth);
		const box = panel().getBoundingClientRect();
		expect(Math.round(box.height)).toBe(window.innerHeight);
		expect(Math.round(box.width)).toBe(21 * 16);
	});

	it('stays the height of the window with more content than fits, the body scrolling', async () => {
		await render(SheetHarness, { size: 'xs', tall: true });
		await trigger().click();
		const box = await settled();
		expect(Math.round(box.height)).toBe(window.innerHeight);
		const body = panel().querySelector('.sv-modal__body') as HTMLElement;
		expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
		// Focus moving in on opening can scroll the body back, so scroll until it holds.
		const last = page.getByText('The last line').element();
		await expect
			.poll(() => {
				body.scrollTop = body.scrollHeight;
				return Math.round(last.getBoundingClientRect().bottom);
			})
			.toBeLessThanOrEqual(window.innerHeight);
		expect(last.getBoundingClientRect().top).toBeGreaterThan(0);
	});

	it('takes the start and end edges from the writing direction', async () => {
		await render(SheetHarness, { side: 'start', dir: 'rtl' });
		await trigger().click();
		await settled();
		await expect
			.poll(() => Math.round(panel().getBoundingClientRect().right))
			.toBe(window.innerWidth);
	});

	it('sits on the bottom edge from below, as wide as its size at most', async () => {
		await render(SheetHarness, { side: 'bottom', size: 'xs' });
		await trigger().click();
		await settled();
		await expect
			.poll(() => Math.round(panel().getBoundingClientRect().bottom))
			.toBe(window.innerHeight);
		const box = panel().getBoundingClientRect();
		expect(Math.round(box.width)).toBeLessThanOrEqual(21 * 16);
		expect(box.height).toBeLessThan(window.innerHeight);
	});

	it('closes on Escape and on the backdrop, and gives focus back to its trigger', async () => {
		// Narrow enough to leave backdrop beside it in the test frame, which is 414px wide.
		await render(SheetHarness, { size: 'xs' });
		await trigger().click();
		await settled();
		await userEvent.keyboard('{Escape}');
		await expect.element(sheet()).not.toBeInTheDocument();
		await expect.element(page.getByTestId('reason')).toHaveTextContent('escape');
		await expect.element(trigger()).toHaveFocus();
		await trigger().click();
		await settled();
		await userEvent.click(sheet(), { position: { x: 4, y: 4 } });
		await expect.element(sheet()).not.toBeInTheDocument();
		await expect.element(page.getByTestId('reason')).toHaveTextContent('outside');
	});
});

describe('Sheet swiped down', () => {
	const open = async (props = {}) => {
		await render(SheetHarness, { side: 'bottom', size: 'xs', open: true, ...props });
		return settled();
	};

	it('closes after a long slow drag, as a press outside does', async () => {
		const { height } = await open();
		await swipe(
			title(),
			[
				[0, 5],
				[0, 40],
				[0, 5 + height / 2]
			],
			60
		);
		await expect.element(sheet()).not.toBeInTheDocument();
		await expect.element(page.getByTestId('reason')).toHaveTextContent('outside');
	});

	it('closes after a short flick', async () => {
		await open();
		await swipe(body(), [
			[0, 2],
			[0, 20],
			[0, 45]
		]);
		await expect.element(sheet()).not.toBeInTheDocument();
	});

	it('slides back after a short slow drag', async () => {
		await open();
		await swipe(
			title(),
			[
				[0, 2],
				[0, 12],
				[0, 20]
			],
			60
		);
		expect(panel().style.translate).toBe('');
		await expect.element(sheet()).toBeVisible();
		await expect
			.poll(() => Math.round(panel().getBoundingClientRect().bottom))
			.toBe(window.innerHeight);
	});

	it('leaves a finger that goes up or across to the browser', async () => {
		await open();
		expect(
			await swipe(body(), [
				[0, -10],
				[0, 90]
			])
		).toEqual([false, false]);
		expect(
			await swipe(body(), [
				[20, 10],
				[20, 90]
			])
		).toEqual([false, false]);
		await expect.element(sheet()).toBeVisible();
	});

	it('scrolls its content back to the start before it moves', async () => {
		await open({ tall: true });
		await expect
			.poll(() => {
				body().scrollTop = 200;
				return body().scrollTop;
			})
			.toBe(200);
		expect(
			await swipe(body().querySelector('label')!, [
				[0, 10],
				[0, 90]
			])
		).toEqual([false, false]);
		await expect.element(sheet()).toBeVisible();
	});

	it('leaves a finger on a surface that pans by itself', async () => {
		await open();
		body().style.touchAction = 'none';
		expect(
			await swipe(body(), [
				[0, 10],
				[0, 90]
			])
		).toEqual([false, false]);
		await expect.element(sheet()).toBeVisible();
	});

	it('stays when it is persistent, and from another side', async () => {
		const screen = await render(SheetHarness, { side: 'bottom', open: true, persistent: true });
		await settled();
		expect(
			await swipe(title(), [
				[0, 10],
				[0, 90]
			])
		).toEqual([false, false]);
		await screen.rerender({ side: 'end', persistent: false });
		expect(
			await swipe(title(), [
				[0, 10],
				[0, 90]
			])
		).toEqual([false, false]);
		await expect.element(sheet()).toBeVisible();
	});
});
