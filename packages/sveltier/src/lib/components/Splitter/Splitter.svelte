<script lang="ts">
	// The line between two panes, which resizes one of them. See SplitterProps.
	import type { KeyboardEventHandler, PointerEventHandler } from 'svelte/elements';
	import { checkValue, DEV } from '#dev';
	import { useDefaults } from '../../core/defaults/context.js';
	import { sharedClasses } from '../../core/props/classes.js';
	import { ORIENTATIONS } from '../../core/props/types.js';
	import './splitter.css';
	import type { SplitterDefaults, SplitterProps } from './types.js';

	// How many steps an arrow key moves the line with Shift held.
	const FAR = 5;

	let {
		color,
		disabled,
		label,
		value = $bindable(),
		onchange,
		min = 0,
		max,
		step = 13,
		orientation = 'vertical',
		reverse = false,
		onpointerdown,
		onpointermove,
		onpointerup,
		onpointercancel,
		onlostpointercapture,
		onkeydown,
		class: className,
		ref = $bindable(null),
		...rest
	}: SplitterProps = $props();

	const resolve = useDefaults<SplitterDefaults>('Splitter', { color: 'primary', disabled: false });
	const p = $derived(resolve({ color, disabled }));
	if (DEV) $effect(() => checkValue('Splitter', 'orientation', orientation, ORIENTATIONS));

	const vertical = $derived(orientation === 'vertical');
	// Whole pixels, and min when the bounds cross or the size is no number.
	const clamp = (size: number) => Math.max(min, Math.min(max, Math.round(size) || 0));
	const current = $derived(clamp(value ?? min));
	// A value outside the bounds, as when max follows a window made smaller, comes back inside
	// them, and the pane sized with it does too.
	$effect(() => {
		if (value !== undefined && value !== current) value = current;
	});

	// The drag under way: the pointer that holds the line, where it pressed, the size the pane
	// had then, and which way grows the pane.
	let drag = $state.raw<{ pointer: number; at: number; from: number; grows: number }>();

	/**
	 * 1 when moving the line towards the right, or down, makes the pane larger, and -1 when it
	 * makes it smaller: the pane after the line, or the one before it on a right-to-left page.
	 */
	function grows(line: HTMLElement): number {
		const rtl = vertical && getComputedStyle(line).direction === 'rtl';
		return reverse === rtl ? 1 : -1;
	}

	function resize(size: number) {
		const next = clamp(size);
		if (next !== value) value = next;
	}

	const pressed: PointerEventHandler<HTMLDivElement> = (event) => {
		onpointerdown?.(event);
		// A second finger on the line leaves the drag to the first.
		if (event.defaultPrevented || p.disabled || event.button !== 0 || drag) return;
		// No text selected and no page scrolled by the drag; focus is given by hand instead.
		event.preventDefault();
		const line = event.currentTarget;
		line.focus();
		// The line holds the pointer, so the drag goes on outside it. A pointer made by a script
		// is not one the browser can hold.
		if (event.isTrusted) line.setPointerCapture(event.pointerId);
		drag = {
			pointer: event.pointerId,
			at: vertical ? event.clientX : event.clientY,
			from: current,
			grows: grows(line)
		};
	};

	const moved: PointerEventHandler<HTMLDivElement> = (event) => {
		onpointermove?.(event);
		if (drag?.pointer !== event.pointerId) return;
		// A move with no button down is a release the line never heard of, as when the pointer is
		// let go outside the window: the drag ends where it was.
		if (!event.buttons) return end();
		const at = vertical ? event.clientX : event.clientY;
		resize(drag.from + (at - drag.at) * drag.grows);
	};

	function end() {
		const from = drag?.from;
		drag = undefined;
		if (current !== from) onchange?.(current);
	}

	// The release, a cancelled pointer and a lost capture all end the drag; the first one counts.
	// Each calls the app's own handler for it first.
	const released =
		(
			own: PointerEventHandler<HTMLDivElement> | null | undefined
		): PointerEventHandler<HTMLDivElement> =>
		(event) => {
			own?.(event);
			if (drag?.pointer === event.pointerId) end();
		};

	const keyed: KeyboardEventHandler<HTMLDivElement> = (event) => {
		onkeydown?.(event);
		if (event.defaultPrevented || p.disabled) return;
		if (event.altKey || event.ctrlKey || event.metaKey) return;
		const [back, forth] = vertical ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'];
		let size: number;
		if (event.key === 'Home') size = min;
		else if (event.key === 'End') size = max;
		else if (event.key === back || event.key === forth) {
			const far = step * (event.shiftKey ? FAR : 1) * grows(event.currentTarget);
			size = current + (event.key === forth ? far : -far);
		} else return;
		event.preventDefault();
		const from = current;
		resize(size);
		if (current !== from) onchange?.(current);
	};
</script>

<!-- A separator that takes focus and holds a value is a widget: the ARIA window splitter. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
	bind:this={ref}
	{...rest}
	role="separator"
	tabindex={p.disabled ? undefined : 0}
	aria-label={label}
	aria-orientation={vertical ? 'vertical' : undefined}
	aria-valuenow={current}
	aria-valuemin={min}
	aria-valuemax={Math.max(min, max)}
	aria-disabled={p.disabled || undefined}
	class={[
		'sv-splitter',
		sharedClasses({ color: p.color }, 'Splitter'),
		vertical && 'sv-splitter--vertical',
		drag && 'sv-splitter--dragging',
		p.disabled && 'sv-splitter--disabled',
		className
	]}
	onpointerdown={pressed}
	onpointermove={moved}
	onpointerup={released(onpointerup)}
	onpointercancel={released(onpointercancel)}
	onlostpointercapture={released(onlostpointercapture)}
	onkeydown={keyed}
></div>
