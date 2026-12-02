<script lang="ts" generics="T extends string | number">
	// One choice among a few, as a radio group. See SegmentedControlProps for the props.
	import { useDefaults } from '../../core/defaults/context.js';
	import { sharedClasses } from '../../core/props/classes.js';
	import Tooltip from '../Tooltip/Tooltip.svelte';
	import type { TriggerAttributes } from '../../core/overlay/types.js';
	import { rovingFocus } from '../../primitives/focus/roving-focus.js';
	import '../../styles/field-text.css';
	import './segmented-control.css';
	import type {
		SegmentedControlDefaults,
		SegmentedControlOption,
		SegmentedControlProps
	} from './types.js';

	let {
		variant,
		color,
		size,
		density,
		rounded,
		options,
		label,
		hint,
		value = $bindable(),
		onchange,
		activation = 'automatic',
		disabled = false,
		wrap = false,
		class: className,
		style,
		ref = $bindable(null),
		'aria-labelledby': labelledBy,
		'aria-describedby': describedBy,
		...rest
	}: SegmentedControlProps<T> = $props();

	const uid = $props.id();
	// With a label or a hint, the group sits in a field that carries them, and the class and style.
	const field = $derived(label !== undefined || hint !== undefined);

	const resolve = useDefaults<SegmentedControlDefaults>('SegmentedControl', {
		variant: 'elevated',
		color: 'neutral',
		size: 'md',
		density: 'default',
		rounded: true
	});
	const p = $derived(resolve({ variant, color, size, density, rounded }));
	const index = $derived(options.findIndex((option) => option.value === value));

	// Selection follows focus, as in a radio group: arrows move and pick, unless activation is
	// manual, when Enter or Space (a click) picks.
	function pick(option: SegmentedControlOption<T>) {
		if (disabled || option.disabled || option.value === value) return;
		value = option.value;
		onchange?.(option.value);
	}
</script>

<!-- No optional parameter: Svelte 5.40 leaves its `?` in the compiled snippet. -->
{#snippet radio(option: SegmentedControlOption<T>, tip: TriggerAttributes | undefined)}
	<button
		{...option.attributes}
		{...tip}
		aria-describedby={[tip?.['aria-describedby'], option.attributes?.['aria-describedby']]
			.filter(Boolean)
			.join(' ') || undefined}
		type="button"
		role="radio"
		class={['sv-segmented__option', option.attributes?.class]}
		data-sv-item
		aria-checked={option.value === value}
		disabled={disabled || option.disabled}
		onclick={() => pick(option)}
		onfocus={() => activation === 'automatic' && pick(option)}
	>
		{option.label}
	</button>
{/snippet}

{#snippet group()}
	<div
		bind:this={ref}
		{...rest}
		role="radiogroup"
		aria-labelledby={labelledBy ?? (label ? `${uid}-label` : undefined)}
		aria-describedby={[describedBy, hint ? `${uid}-hint` : undefined].filter(Boolean).join(' ') ||
			undefined}
		class={[
			'sv-segmented',
			sharedClasses(p, 'SegmentedControl'),
			wrap && 'sv-segmented--wrap',
			!field && className
		]}
		style={field ? undefined : style}
		style:--sv-segments={options.length}
		style:--sv-segment={index}
		{@attach rovingFocus({ orientation: wrap ? 'both' : 'horizontal' })}
	>
		{#if index >= 0 && !wrap}<span class="sv-segmented__thumb" aria-hidden="true"></span>{/if}
		{#each options as option (option.value)}
			{#if option.tooltip}
				<Tooltip text={option.tooltip}>
					{#snippet trigger(tip)}{@render radio(option, tip)}{/snippet}
				</Tooltip>
			{:else}
				{@render radio(option, undefined)}
			{/if}
		{/each}
	</div>
{/snippet}

{#if field}
	<div class={['sv-segmented-field', className]} {style}>
		{#if label}<span class="sv-field__label" id="{uid}-label">{label}</span>{/if}
		{@render group()}
		{#if hint}<p class="sv-field__hint" id="{uid}-hint">{hint}</p>{/if}
	</div>
{:else}
	{@render group()}
{/if}
