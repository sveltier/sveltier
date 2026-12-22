import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import SplitterHarness from '../../../tests/fixtures/SplitterHarness.svelte';

const splitter = () => page.getByRole('separator', { name: 'Sidebar' });
const line = () => splitter().element() as HTMLElement;
const shown = (testId: string) => page.getByTestId(testId);
const value = () => Number(shown('value').element().textContent);
const box = (testId: string) => shown(testId).element().getBoundingClientRect();

/** A pointer event made by the test, at a place in the window. */
const pointer = (
	type: string,
	at: { x?: number; y?: number; id?: number; buttons?: number } = {}
) =>
	new PointerEvent(type, {
		bubbles: true,
		cancelable: true,
		pointerId: at.id ?? 7,
		button: 0,
		buttons: at.buttons ?? 1,
		clientX: at.x ?? 0,
		clientY: at.y ?? 0
	});

describe('Splitter', () => {
	it('is a separator named by its label, with its value and bounds in pixels', async () => {
		await render(SplitterHarness, { value: 240, min: 180, max: 480 });
		await expect.element(splitter()).toHaveAttribute('aria-valuenow', '240');
		expect(line().getAttribute('aria-valuemin')).toBe('180');
		expect(line().getAttribute('aria-valuemax')).toBe('480');
		expect(line().getAttribute('aria-orientation')).toBe('vertical');
		expect(line().tabIndex).toBe(0);
	});

	it('takes a hairline of room between the panes, as tall as their row', async () => {
		await render(SplitterHarness, { value: 200 });
		const rect = line().getBoundingClientRect();
		expect(rect.width).toBe(1);
		expect(rect.height).toBe(300);
		expect(rect.left).toBe(box('before').right);
		expect(box('after').left).toBe(rect.right);
	});

	it('moves a step with an arrow key, five with Shift, and to its bounds with Home and End', async () => {
		await render(SplitterHarness, { value: 200, min: 100, max: 400, step: 10 });
		line().focus();
		await userEvent.keyboard('{ArrowRight}');
		await expect.element(shown('value')).toHaveTextContent('210');
		expect(box('before').width).toBe(210);
		await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
		await expect.element(shown('value')).toHaveTextContent('190');
		await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
		await expect.element(shown('value')).toHaveTextContent('240');
		await userEvent.keyboard('{End}');
		await expect.element(shown('value')).toHaveTextContent('400');
		await userEvent.keyboard('{Home}');
		await expect.element(shown('value')).toHaveTextContent('100');
		await expect.element(splitter()).toHaveAttribute('aria-valuenow', '100');
	});

	it('calls onchange with each value a key gives, and not at a bound it is already on', async () => {
		const onchange = vi.fn();
		const screen = await render(SplitterHarness, { value: 390, max: 400, step: 10, onchange });
		line().focus();
		await userEvent.keyboard('{ArrowRight}');
		expect(onchange).toHaveBeenCalledExactlyOnceWith(400);
		await userEvent.keyboard('{ArrowRight}{End}');
		expect(onchange).toHaveBeenCalledTimes(1);
		// Set from code, the value moves the line and reports nothing.
		await screen.rerender({ value: 250 });
		await expect.element(splitter()).toHaveAttribute('aria-valuenow', '250');
		expect(onchange).toHaveBeenCalledTimes(1);
	});

	it('leaves the keys of the other axis, and keys with a modifier, to the page', async () => {
		// Whether each key was taken, seen from the window once the line has handled it.
		const taken: boolean[] = [];
		const seen = (event: KeyboardEvent) => taken.push(event.defaultPrevented);
		window.addEventListener('keydown', seen);
		const onkeydown = vi.fn();
		await render(SplitterHarness, { value: 200, onkeydown });
		line().focus();
		await userEvent.keyboard('{ArrowDown}{ArrowUp}a{Control>}{ArrowRight}{/Control}');
		expect(value()).toBe(200);
		expect(taken.includes(true)).toBe(false);
		await userEvent.keyboard('{ArrowRight}');
		expect(taken.at(-1)).toBe(true);
		// The app's own handler still hears every key.
		expect(onkeydown).toHaveBeenCalledTimes(taken.length);
		window.removeEventListener('keydown', seen);
	});

	it('leaves a key or a press alone when the app’s own handler has taken it', async () => {
		await render(SplitterHarness, {
			value: 200,
			onkeydown: (event: KeyboardEvent) => event.preventDefault(),
			onpointerdown: (event: PointerEvent) => event.preventDefault()
		});
		line().focus();
		await userEvent.keyboard('{ArrowRight}{End}');
		line().dispatchEvent(pointer('pointerdown', { x: 200 }));
		line().dispatchEvent(pointer('pointermove', { x: 260 }));
		await expect.element(splitter()).not.toHaveClass('sv-splitter--dragging');
		expect(value()).toBe(200);
	});

	it('sizes the pane after it when reversed: moving towards the start grows the pane', async () => {
		await render(SplitterHarness, { value: 200, step: 10, reverse: true });
		expect(box('after').width).toBe(200);
		line().focus();
		await userEvent.keyboard('{ArrowLeft}');
		await expect.element(shown('value')).toHaveTextContent('210');
		expect(box('after').width).toBe(210);
		await userEvent.keyboard('{ArrowRight}{ArrowRight}');
		await expect.element(shown('value')).toHaveTextContent('190');
	});

	it('follows the page direction: from right to left, the left arrow grows the first pane', async () => {
		await render(SplitterHarness, { value: 200, step: 10, dir: 'rtl' });
		line().focus();
		await userEvent.keyboard('{ArrowLeft}');
		await expect.element(shown('value')).toHaveTextContent('210');
		// The line moved left with the key: the first pane, on the right, is wider.
		expect(box('before').width).toBe(210);
		expect(box('before').right).toBe(box('panes').right);
	});

	it('lies between rows when horizontal, and moves with the up and down arrows', async () => {
		await render(SplitterHarness, { value: 100, max: 250, step: 10, orientation: 'horizontal' });
		expect(line().hasAttribute('aria-orientation')).toBe(false);
		const rect = line().getBoundingClientRect();
		expect(rect.height).toBe(1);
		expect(rect.width).toBe(600);
		line().focus();
		await userEvent.keyboard('{ArrowDown}');
		await expect.element(shown('value')).toHaveTextContent('110');
		expect(box('before').height).toBe(110);
		await userEvent.keyboard('{ArrowRight}{ArrowUp}{ArrowUp}');
		await expect.element(shown('value')).toHaveTextContent('90');
	});

	it('follows a dragged pointer between its bounds, and calls onchange once it is let go', async () => {
		const onchange = vi.fn();
		await render(SplitterHarness, { value: 200, min: 100, max: 400, onchange });
		const start = line().getBoundingClientRect().left;
		line().dispatchEvent(pointer('pointerdown', { x: start }));
		expect(document.activeElement).toBe(line());
		await expect.element(splitter()).toHaveClass('sv-splitter--dragging');
		line().dispatchEvent(pointer('pointermove', { x: start + 60 }));
		await expect.element(shown('value')).toHaveTextContent('260');
		expect(box('before').width).toBe(260);
		line().dispatchEvent(pointer('pointermove', { x: start + 900 }));
		await expect.element(shown('value')).toHaveTextContent('400');
		line().dispatchEvent(pointer('pointermove', { x: start - 900 }));
		await expect.element(shown('value')).toHaveTextContent('100');
		line().dispatchEvent(pointer('pointermove', { x: start + 30.4 }));
		await expect.element(shown('value')).toHaveTextContent('230');
		expect(onchange).not.toHaveBeenCalled();
		line().dispatchEvent(pointer('pointerup', { x: start + 30.4 }));
		expect(onchange).toHaveBeenCalledExactlyOnceWith(230);
		await expect.element(splitter()).not.toHaveClass('sv-splitter--dragging');
		// A pointer that moves over the line without pressing it changes nothing.
		line().dispatchEvent(pointer('pointermove', { x: start + 200 }));
		expect(value()).toBe(230);
	});

	it('ends a drag that is cancelled or loses the pointer, and reports nothing unchanged', async () => {
		const onchange = vi.fn();
		await render(SplitterHarness, { value: 200, onchange });
		const start = line().getBoundingClientRect().left;
		for (const end of ['pointercancel', 'lostpointercapture']) {
			line().dispatchEvent(pointer('pointerdown', { x: start }));
			await expect.element(splitter()).toHaveClass('sv-splitter--dragging');
			line().dispatchEvent(pointer(end));
			await expect.element(splitter()).not.toHaveClass('sv-splitter--dragging');
			// Once ended, the pointer moves the line no more.
			line().dispatchEvent(pointer('pointermove', { x: start + 60 }));
			expect(value()).toBe(200);
		}
		expect(onchange).not.toHaveBeenCalled();
		line().dispatchEvent(pointer('pointerdown', { x: start }));
		line().dispatchEvent(pointer('pointermove', { x: start + 40 }));
		line().dispatchEvent(pointer('lostpointercapture'));
		// The pointer's own release, after the capture is gone, reports nothing twice.
		line().dispatchEvent(pointer('pointerup'));
		expect(onchange).toHaveBeenCalledExactlyOnceWith(240);
	});

	it('ends a drag whose release it never heard of, on the first move with no button down', async () => {
		const onchange = vi.fn();
		await render(SplitterHarness, { value: 200, onchange });
		const start = line().getBoundingClientRect().left;
		line().dispatchEvent(pointer('pointerdown', { x: start }));
		line().dispatchEvent(pointer('pointermove', { x: start + 40 }));
		// Let go outside the window, then back over the line with nothing pressed.
		line().dispatchEvent(pointer('pointermove', { x: 0, buttons: 0 }));
		await expect.element(splitter()).not.toHaveClass('sv-splitter--dragging');
		expect(value()).toBe(240);
		expect(onchange).toHaveBeenCalledExactlyOnceWith(240);
	});

	it('follows a real pointer past its own edges, as it holds the pointer', async () => {
		await render(SplitterHarness, { value: 200, min: 100, max: 400 });
		await userEvent.dragAndDrop(splitter(), shown('after'), {
			targetPosition: { x: 100, y: 150 }
		});
		// From the middle of the line to 100px into the second pane.
		expect(Math.abs(value() - 300)).toBeLessThanOrEqual(2);
		await expect.element(shown('changes')).toHaveTextContent(String(value()));
	});

	it('drags towards the start to grow a reversed pane, and up and down between rows', async () => {
		const screen = await render(SplitterHarness, { value: 200, reverse: true });
		let start = line().getBoundingClientRect().left;
		line().dispatchEvent(pointer('pointerdown', { x: start }));
		line().dispatchEvent(pointer('pointermove', { x: start - 50 }));
		line().dispatchEvent(pointer('pointerup'));
		await expect.element(shown('value')).toHaveTextContent('250');
		await screen.rerender({ value: 100, max: 250, reverse: false, orientation: 'horizontal' });
		start = line().getBoundingClientRect().top;
		line().dispatchEvent(pointer('pointerdown', { y: start }));
		line().dispatchEvent(pointer('pointermove', { x: 500, y: start + 40 }));
		line().dispatchEvent(pointer('pointerup'));
		await expect.element(shown('value')).toHaveTextContent('140');
	});

	it('stays where it is when disabled: no focus, no keys, no drag', async () => {
		await render(SplitterHarness, { value: 200, disabled: true });
		expect(line().hasAttribute('tabindex')).toBe(false);
		expect(line().getAttribute('aria-disabled')).toBe('true');
		const start = line().getBoundingClientRect().left;
		line().dispatchEvent(pointer('pointerdown', { x: start }));
		line().dispatchEvent(pointer('pointermove', { x: start + 60 }));
		line().dispatchEvent(pointer('pointerup'));
		expect(value()).toBe(200);
		await expect.element(splitter()).not.toHaveClass('sv-splitter--dragging');
	});

	it('shows a bar in the accent with focus from the keyboard, in place of an outline', async () => {
		await render(SplitterHarness, { value: 200 });
		const bar = () => getComputedStyle(line(), '::after');
		expect(bar().opacity).toBe('0');
		await userEvent.keyboard('{Tab}');
		expect(document.activeElement).toBe(line());
		const probe = document.createElement('span');
		probe.style.color = 'var(--sv-color-primary)';
		line().parentElement!.append(probe);
		await expect.poll(() => bar().opacity).toBe('1');
		expect(bar().backgroundColor).toBe(getComputedStyle(probe).color);
		expect(getComputedStyle(line()).outlineStyle).toBe('none');
		probe.remove();
	});

	it('brings a value outside its bounds back inside them, and the pane with it', async () => {
		const onchange = vi.fn();
		const screen = await render(SplitterHarness, { value: 380, min: 100, max: 400, onchange });
		// The room shrinks: max follows it, and the pane may not stay wider.
		await screen.rerender({ max: 250 });
		await expect.element(shown('value')).toHaveTextContent('250');
		expect(box('before').width).toBe(250);
		await screen.rerender({ value: 40 });
		await expect.element(shown('value')).toHaveTextContent('100');
		await screen.rerender({ value: 180.6 });
		await expect.element(shown('value')).toHaveTextContent('181');
		// Set from code each time: nothing to report.
		expect(onchange).not.toHaveBeenCalled();
	});

	it('follows a drag towards the left on a right-to-left page, where the first pane grows', async () => {
		await render(SplitterHarness, { value: 200, dir: 'rtl' });
		const start = line().getBoundingClientRect().left;
		line().dispatchEvent(pointer('pointerdown', { x: start }));
		line().dispatchEvent(pointer('pointermove', { x: start - 50 }));
		line().dispatchEvent(pointer('pointerup'));
		await expect.element(shown('value')).toHaveTextContent('250');
		expect(Math.round(line().getBoundingClientRect().left)).toBe(Math.round(start - 50));
	});

	it('leaves the drag to the pointer that began it when a second one presses the line', async () => {
		const onchange = vi.fn();
		await render(SplitterHarness, { value: 200, onchange });
		const start = line().getBoundingClientRect().left;
		line().dispatchEvent(pointer('pointerdown', { x: start }));
		line().dispatchEvent(pointer('pointermove', { x: start + 40 }));
		line().dispatchEvent(pointer('pointerdown', { x: start + 40, id: 8 }));
		line().dispatchEvent(pointer('pointermove', { x: start + 300, id: 8 }));
		line().dispatchEvent(pointer('pointerup', { id: 8 }));
		expect(onchange).not.toHaveBeenCalled();
		line().dispatchEvent(pointer('pointermove', { x: start + 70 }));
		await expect.element(shown('value')).toHaveTextContent('270');
		line().dispatchEvent(pointer('pointerup'));
		expect(onchange).toHaveBeenCalledExactlyOnceWith(270);
	});

	it('calls the app’s own pointer handlers as well as its own', async () => {
		const heard: string[] = [];
		const hear = (event: PointerEvent) => heard.push(event.type);
		await render(SplitterHarness, {
			value: 200,
			onpointerdown: hear,
			onpointermove: hear,
			onpointerup: hear,
			onpointercancel: hear,
			onlostpointercapture: hear
		});
		for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) {
			line().dispatchEvent(pointer(type, { x: 230 }));
		}
		line().dispatchEvent(pointer('lostpointercapture'));
		expect(heard).toEqual([
			'pointerdown',
			'pointermove',
			'pointerup',
			'pointercancel',
			'lostpointercapture'
		]);
	});

	it('takes presses a little into each pane, and none beside it when disabled', async () => {
		const screen = await render(SplitterHarness, { value: 200 });
		const rect = line().getBoundingClientRect();
		const at = (x: number) => document.elementFromPoint(x, rect.top + 150);
		expect(at(rect.left - 2.5)).toBe(line());
		expect(at(rect.right + 2.5)).toBe(line());
		expect(at(rect.left - 4.5)).toBe(shown('before').element());
		expect(at(rect.right + 4.5)).toBe(shown('after').element());
		await screen.rerender({ disabled: true });
		await expect.element(splitter()).toHaveAttribute('aria-disabled', 'true');
		expect(at(rect.left - 2.5)).toBe(shown('before').element());
		expect(at(rect.right + 2.5)).toBe(shown('after').element());
	});

	it('merges class and passes other attributes to the line', async () => {
		await render(SplitterHarness, { value: 200, class: 'extra', 'aria-controls': 'sidebar' });
		expect(line().className).toContain('sv-splitter');
		expect(line().className).toContain('extra');
		expect(line().getAttribute('aria-controls')).toBe('sidebar');
	});
});
