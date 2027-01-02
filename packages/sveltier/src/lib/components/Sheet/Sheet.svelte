<script lang="ts">
	// A modal panel against an edge of the screen, on the shared modal shell. See SheetProps.
	import { checkValue, DEV } from '#dev';
	import { useDefaults } from '../../core/defaults/context.js';
	import { sharedClasses } from '../../core/props/classes.js';
	import Modal from '../Modal/Modal.svelte';
	import './sheet.css';
	import { slide } from './slide.js';
	import { swipeDown } from './swipe.js';
	import { SHEET_SIDES, type SheetDefaults, type SheetProps } from './types.js';

	let {
		size,
		density,
		rounded,
		side = 'end',
		persistent = false,
		open = $bindable(false),
		class: className,
		ref = $bindable(null),
		...rest
	}: SheetProps = $props();

	const resolve = useDefaults<SheetDefaults>('Sheet', {
		size: 'sm',
		density: 'default',
		rounded: true
	});
	const p = $derived(resolve({ size, density, rounded }));

	// A sheet from the bottom that can be dismissed can be swiped away.
	const swipes = $derived(side === 'bottom' && !persistent);

	if (DEV) $effect(() => checkValue('Sheet', 'side', side, SHEET_SIDES));
</script>

<Modal
	{...rest}
	component="Sheet"
	placement={side}
	{persistent}
	gesture={swipes ? swipeDown : undefined}
	panelClass={sharedClasses(p, 'Sheet')}
	enter={slide(side)}
	class={['sv-sheet', swipes && 'sv-sheet--swipes', className]}
	bind:open
	bind:ref
/>
