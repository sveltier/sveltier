<script lang="ts">
	import { Button, Table, type TableColumn } from '@sveltier/ui';

	type Signal = { id: string; symbol: string; side: 'Buy' | 'Sell'; price: number; reason: string };

	const signals: Signal[] = [
		{
			id: 's1',
			symbol: 'BTC',
			side: 'Buy',
			price: 64210.5,
			reason: 'Closed above the range high.'
		},
		{ id: 's2', symbol: 'ETH', side: 'Sell', price: 3182.4, reason: 'Funding turned negative.' },
		{ id: 's3', symbol: 'SOL', side: 'Buy', price: 142.18, reason: 'Volume doubled on the hour.' },
		{ id: 's4', symbol: 'ADA', side: 'Buy', price: 0.4512, reason: 'Held the weekly low twice.' }
	];

	const columns: TableColumn<Signal>[] = [
		{ key: 'symbol', label: 'Symbol', rowHeader: true, sort: true },
		{ key: 'side', label: 'Side', stack: 'secondary' },
		{ key: 'price', label: 'Price', sort: true, stack: 'primary' }
	];

	// The id of the open signal, or null: bind it to open one from elsewhere, or to save it.
	let expanded = $state<string | null>(null);
</script>

<!-- A press on a row opens its reason right under it; on a phone, under its block. -->
<Table caption="Signals" {columns} items={signals} itemKey="id" stack="sm" bind:expanded>
	{#snippet detail(signal, close)}
		<div class="reason">
			<p>{signal.side} {signal.symbol} at {signal.price}: {signal.reason}</p>
			<Button size="sm" variant="tonal" onclick={close}>Done</Button>
		</div>
	{/snippet}
</Table>

<style>
	.reason {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sv-space-8) var(--sv-space-13);
		align-items: center;
		justify-content: space-between;
	}

	.reason p {
		margin: 0;
	}
</style>
