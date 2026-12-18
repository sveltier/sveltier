<script lang="ts">
	import { Avatar, Card, Chip, List, ListItem, SegmentedControl } from '@sveltier/ui';

	type Period = '24h' | '7d' | '30d' | '90d';

	const periods = (['24h', '7d', '30d', '90d'] as const).map((value) => ({ value, label: value }));
	const channels = [
		{ id: 'se', name: 'Search', detail: '42% · organic', visits: '20,248' },
		{ id: 'di', name: 'Direct', detail: '27% · typed or saved', visits: '13,017' },
		{ id: 'so', name: 'Social', detail: '18% · shared links', visits: '8,678' }
	];

	let period = $state<Period>('7d');
</script>

<Card title="Traffic" subtitle="Marketing site · this week" level={3}>
	{#snippet append()}<Chip color="up" size="sm">+14.8% vs last week</Chip>{/snippet}
	<p class="total">48,210 <span>visitors</span></p>
	<SegmentedControl options={periods} bind:value={period} size="sm" aria-label="Period" />
	<List density="compact">
		{#each channels as item (item.id)}
			<ListItem title={item.name} subtitle={item.detail}>
				{#snippet prepend()}<Avatar size="sm">{item.id.toUpperCase()}</Avatar>{/snippet}
				{#snippet append()}<span class="value">{item.visits}</span>{/snippet}
			</ListItem>
		{/each}
	</List>
</Card>

<style>
	.total {
		margin: 0;
		font: var(--sv-weight-display) var(--sv-text-headline) / 1 var(--sv-font-display);
		letter-spacing: var(--sv-tracking-display);
		font-variant-numeric: tabular-nums;
	}

	.total span,
	.value {
		color: var(--sv-color-text-muted);
		font-variant-numeric: tabular-nums;
	}

	.total span {
		font-size: var(--sv-text-base);
		font-weight: var(--sv-weight-regular);
		letter-spacing: normal;
	}
</style>
