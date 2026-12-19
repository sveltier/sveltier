<script lang="ts" module>
	export type Signal = { id: string; symbol: string; price: number; reason: string };

	export const SIGNALS: Signal[] = [
		{ id: 's1', symbol: 'BTC', price: 64200, reason: 'Broke out of the range' },
		{ id: 's2', symbol: 'ETH', price: 3180, reason: 'Funding turned negative' },
		{ id: 's3', symbol: 'SOL', price: 142, reason: 'Volume doubled' },
		{ id: 's4', symbol: 'ADA', price: 0.45, reason: 'Held the weekly low' }
	];
</script>

<script lang="ts">
	// Signals whose rows open their reason under themselves. The test picks the props, sees the
	// bound open rows, and presses the detail's Done button, which closes it through close().
	import Table from '../../lib/components/Table/Table.svelte';
	import type { TableColumn, TableProps } from '../../lib/components/Table/types.js';
	import ThemeProvider from '../../lib/core/theme/ThemeProvider.svelte';
	import { monolith } from '../../lib/themes/monolith.js';

	let {
		items = SIGNALS,
		expanded = $bindable(),
		width,
		maxBlockSize,
		...props
	}: Partial<TableProps<Signal, 'id'>> & {
		width?: string;
		maxBlockSize?: string;
	} = $props();

	const columns: TableColumn<Signal>[] = [
		{ key: 'symbol', label: 'Symbol', rowHeader: true, sort: true },
		{ key: 'price', label: 'Price', sort: true, stack: 'primary' },
		{ id: 'actions', label: 'Actions', hideLabel: true, cell: action }
	];
	let pressed = $state('');
</script>

{#snippet action(signal: Signal)}
	<button type="button" onclick={() => (pressed = signal.symbol)}>Mute {signal.symbol}</button>
{/snippet}

{#snippet reason(signal: Signal, close: () => void)}
	<p data-testid="reason">{signal.reason}</p>
	<button type="button" onclick={close}>Done</button>
{/snippet}

<ThemeProvider themes={monolith} theme="monolith-light" storageKey={false}>
	<div style:inline-size={width}>
		<Table
			data-testid="table"
			caption="Signals"
			{items}
			{columns}
			itemKey="id"
			detail={reason}
			bind:expanded
			style={maxBlockSize ? `max-block-size: ${maxBlockSize}` : undefined}
			{...props}
		/>
	</div>
	<output data-testid="open">{JSON.stringify(expanded ?? null)}</output>
	<output data-testid="pressed">{pressed}</output>
</ThemeProvider>
