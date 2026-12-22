<script lang="ts">
	// Two panes with a Splitter between them, in a themed scope: the first pane is as wide (or as
	// tall) as the bound value, or the second one when the splitter is reversed. The value and
	// every onchange are written out.
	import Splitter from '../../lib/components/Splitter/Splitter.svelte';
	import type { SplitterProps } from '../../lib/components/Splitter/types.js';
	import ThemeProvider from '../../lib/core/theme/ThemeProvider.svelte';
	import { monolith } from '../../lib/themes/monolith.js';

	let {
		value = $bindable(200),
		max = 400,
		dir,
		onchange,
		...props
	}: Partial<SplitterProps> & { dir?: 'ltr' | 'rtl' } = $props();
	let changes = $state<number[]>([]);

	const rows = $derived(props.orientation === 'horizontal');
	const sized = $derived(`flex: none; ${rows ? 'block-size' : 'inline-size'}: ${value}px`);
	const rest = 'flex: 1; min-inline-size: 0; min-block-size: 0';
</script>

<ThemeProvider themes={monolith} theme="monolith-light" storageKey={false}>
	<div
		{dir}
		data-testid="panes"
		style:display="flex"
		style:flex-direction={rows ? 'column' : 'row'}
		style:inline-size="600px"
		style:block-size="300px"
	>
		<div data-testid="before" style={props.reverse ? rest : sized}></div>
		<Splitter
			label="Sidebar"
			{max}
			{...props}
			bind:value
			onchange={(next) => {
				changes.push(next);
				onchange?.(next);
			}}
		/>
		<div data-testid="after" style={props.reverse ? sized : rest}></div>
	</div>
	<span data-testid="value">{value}</span>
	<span data-testid="changes">{changes.join(',')}</span>
</ThemeProvider>
