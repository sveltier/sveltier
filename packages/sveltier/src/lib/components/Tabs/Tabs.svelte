<script lang="ts" generics="T extends string | number">
	// Tabs and the selected tab's panel. See TabsProps for the props.
	import { checkValue, DEV } from '#dev';
	import { useDefaults } from '../../core/defaults/context.js';
	import { sharedClasses } from '../../core/props/classes.js';
	import { rovingFocus } from '../../primitives/focus/roving-focus.js';
	import { motion } from '../../primitives/motion/motion.js';
	import './tabs.css';
	import { TABS_MARKS, type TabsDefaults, type TabsItem, type TabsProps } from './types.js';

	let {
		color,
		mark,
		size,
		density,
		grow,
		items,
		value = $bindable(),
		onchange,
		activation = 'automatic',
		panel,
		fill = false,
		id,
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledby,
		class: className,
		ref = $bindable(null),
		...rest
	}: TabsProps<T> = $props();

	const resolve = useDefaults<TabsDefaults>('Tabs', {
		color: 'primary',
		mark: 'underline',
		size: 'md',
		density: 'default',
		grow: false
	});
	const p = $derived(resolve({ color, mark, size, density, grow }));
	const base = $props.id();
	const prefix = $derived(id ?? base);

	// Tabs with href are links between pages: a navigation, with the current page marked.
	const links = $derived(items.some((item) => item.href != null));
	// Without a value, the first tab that can be chosen. Links mark only the page that is open:
	// on a page that is none of theirs, none is current.
	const index = $derived.by(() => {
		const chosen = items.findIndex((item) => item.value === value);
		return chosen >= 0 || links ? chosen : items.findIndex((item) => !item.disabled);
	});
	const selected = $derived(items[index]);

	// The mark slides from the tab that was selected to the new one: it starts where it is, over
	// the old tab or wherever a slide still running has got to, moved between the centres and
	// scaled between the widths. A slide cut short is cancelled, so no mark stays behind on it.
	let list = $state<HTMLElement>();
	let last: Element | undefined;
	$effect(() => {
		const tab = list?.children[index];
		if (last && tab && last !== tab && last.isConnected) {
			const a = last.getBoundingClientRect();
			const b = tab.getBoundingClientRect();
			let centre = a.x + a.width / 2;
			let width = a.width;
			const sliding = last.getAnimations({ subtree: true });
			if (sliding.length > 0) {
				// The mark's box is the tab's, scaled around its centre.
				const now = new DOMMatrix(getComputedStyle(last, '::after').transform);
				centre += now.e;
				width *= now.a;
				for (const animation of sliding) animation.cancel();
			}
			const { normal, ease } = motion(tab);
			tab.animate(
				{
					transform: [
						`translateX(${centre - b.x - b.width / 2}px) scaleX(${width / b.width})`,
						'none'
					]
				},
				{ duration: normal, easing: ease, pseudoElement: '::after' }
			);
		}
		// Links on a page that is none of theirs: the mark goes, even mid-slide.
		if (!tab)
			for (const animation of last?.getAnimations({ subtree: true }) ?? []) animation.cancel();
		last = tab;
	});

	if (DEV) {
		$effect(() => checkValue('Tabs', 'mark', p.mark, TABS_MARKS));
	}

	function select(item: TabsItem<T>) {
		if (item.disabled || item.value === selected?.value) return;
		value = item.value;
		onchange?.(item.value);
	}
</script>

<div
	bind:this={ref}
	{...rest}
	id={prefix}
	class={[
		'sv-tabs',
		sharedClasses(p, 'Tabs'),
		p.mark === 'background' && 'sv-tabs--background',
		p.grow && 'sv-tabs--grow',
		fill && 'sv-tabs--fill',
		className
	]}
>
	{#if links}
		<nav
			bind:this={list}
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledby}
			class="sv-tabs__list"
		>
			{#each items as item, i (item.value)}
				<a
					class="sv-tabs__tab"
					href={item.disabled ? undefined : item.href}
					role={item.disabled ? 'link' : undefined}
					aria-disabled={item.disabled || undefined}
					aria-current={i === index ? 'page' : undefined}
					onclick={() => select(item)}
				>
					{item.label}
				</a>
			{/each}
		</nav>
	{:else}
		<div
			bind:this={list}
			role="tablist"
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledby}
			class="sv-tabs__list"
			{@attach rovingFocus({ orientation: 'horizontal' })}
		>
			{#each items as item, i (item.value)}
				<button
					type="button"
					role="tab"
					id="{prefix}-tab-{i}"
					class="sv-tabs__tab"
					data-sv-item
					aria-selected={i === index}
					aria-controls={i === index && panel ? `${prefix}-panel` : undefined}
					disabled={item.disabled}
					onclick={() => select(item)}
					onfocus={() => activation === 'automatic' && select(item)}
				>
					{item.label}
				</button>
			{/each}
		</div>
	{/if}
	{#if panel && selected && !links}
		<!-- Focusable, so keyboard users reach a panel with nothing focusable in it (APG). -->
		<div
			role="tabpanel"
			id="{prefix}-panel"
			aria-labelledby="{prefix}-tab-{index}"
			tabindex="0"
			class="sv-tabs__panel"
		>
			{@render panel(selected)}
		</div>
	{/if}
</div>
