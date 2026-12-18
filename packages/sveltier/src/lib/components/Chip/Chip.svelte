<script lang="ts">
	// A tag, a filter, an action or a link, as a compact pill. See ChipProps for the props.
	import { useDefaults } from '../../core/defaults/context.js';
	import { sveltierError } from '../../core/errors/errors.js';
	import { useLocale } from '../../core/locale/locale.js';
	import { sharedClasses } from '../../core/props/classes.js';
	import { motion, pop } from '../../primitives/motion/motion.js';
	import './chip.css';
	import '../../styles/state-layer.css';
	import type { ChipDefaults, ChipProps } from './types.js';

	let {
		variant,
		offVariant,
		size,
		density,
		color,
		rounded,
		disabled,
		selected = $bindable(),
		hideCheck = false,
		onchange,
		closable = false,
		closeLabel,
		onclose,
		href,
		onclick,
		prepend,
		append,
		children,
		class: className,
		ref = $bindable(null),
		...rest
	}: ChipProps = $props();

	const resolve = useDefaults<ChipDefaults>('Chip', {
		variant: 'tonal',
		offVariant: 'outlined',
		size: 'sm',
		density: 'default',
		color: 'neutral',
		rounded: true,
		disabled: false
	});
	const p = $derived(resolve({ variant, offVariant, size, density, color, rounded, disabled }));
	const locale = useLocale();

	// A filter chip takes its off variant (an outline) while off and its variant while on, with
	// its check: the selection reads by shape and mark, not only by a louder fill.
	const toggle = $derived(selected !== undefined);
	const tag = $derived.by(() => {
		const element = href != null ? 'a' : toggle || onclick ? 'button' : 'span';
		// A close button inside a button or a link would nest one control in another.
		if (closable && element !== 'span') {
			throw sveltierError(
				'SV4001',
				'Chip: a closable chip cannot also be a button or a link, since its close button would sit inside it. Put the action in a Button next to the chip.'
			);
		}
		return element;
	});
	const action = $derived(tag !== 'span');

	function click(event: MouseEvent) {
		if (p.disabled) {
			event.preventDefault();
			return;
		}
		// The state asked for, reported as asked: an owner that keeps its own value through a
		// getter and setter binding may refuse it, and then `selected` reads back unchanged.
		if (toggle) {
			const next = !selected;
			selected = next;
			onchange?.(next);
		}
		(onclick as ((event: MouseEvent) => void) | null | undefined)?.(event);
	}

	const CHECK = 'M4 12.5 5.5 11l4 4 9-9L20 7.5 9.5 18z';
	const CLOSE =
		'M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z';

	// Selected, the check grows in from φ⁻¹ of its size, quickly, as a checkbox's mark does.
	function check(node: Element) {
		return pop(node, { scale: 0.618, duration: motion(node).fast });
	}
</script>

<svelte:element
	this={tag}
	bind:this={ref}
	{...rest}
	href={tag === 'a' && !p.disabled ? href : undefined}
	type={tag === 'button' ? 'button' : undefined}
	role={tag === 'a' && p.disabled ? 'link' : undefined}
	disabled={(tag === 'button' && p.disabled) || undefined}
	aria-disabled={(tag === 'a' && p.disabled) || undefined}
	aria-pressed={toggle ? selected : undefined}
	class={[
		'sv-chip',
		sharedClasses({ ...p, variant: toggle && !selected ? p.offVariant : p.variant }, 'Chip'),
		action && 'sv-chip--action',
		p.disabled && 'sv-chip--disabled',
		className
	]}
	onclick={action ? click : undefined}
>
	{#if selected && !hideCheck}
		<span class="sv-chip__prepend">
			<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" in:check
				><path d={CHECK} /></svg
			>
		</span>
	{:else if prepend}
		<span class="sv-chip__prepend">{@render prepend()}</span>
	{/if}
	{#if children}<span class="sv-chip__label">{@render children()}</span>{/if}
	{#if append}<span class="sv-chip__append">{@render append()}</span>{/if}
	{#if closable}
		<button
			type="button"
			class="sv-chip__close sv-state-layer"
			aria-label={closeLabel ?? locale.t('close')}
			disabled={p.disabled}
			onclick={() => onclose?.()}
		>
			<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={CLOSE} /></svg>
		</button>
	{/if}
</svelte:element>
