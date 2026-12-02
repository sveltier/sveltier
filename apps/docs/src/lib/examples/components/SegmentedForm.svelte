<script>
	import { Button, SegmentedControl, TextField } from '@sveltier/ui';
	let symbol = $state('BTC-USD');
	let style = $state('grid');
	let timeframe = $state('1h');
</script>

<!-- Ends lined up: the boxes, the groups and the button share a bottom edge. -->
<div class="bot-row">
	<TextField label="Symbol" bind:value={symbol} />
	<SegmentedControl
		label="Style"
		options={[
			{ value: 'grid', label: 'Grid' },
			{ value: 'trend', label: 'Trend' }
		]}
		bind:value={style}
	/>
	<SegmentedControl
		label="Timeframe"
		options={[
			{ value: '15m', label: '15m' },
			{ value: '1h', label: '1h' },
			{ value: '4h', label: '4h' }
		]}
		bind:value={timeframe}
	/>
	<Button>Start bot</Button>
</div>

<style>
	.bot-row {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		gap: var(--sv-space-13);
	}
</style>
