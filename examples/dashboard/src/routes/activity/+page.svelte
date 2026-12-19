<script lang="ts">
	import {
		Amount,
		Chip,
		DateRangePicker,
		Pagination,
		Table,
		type TableColumn,
		type TableSort
	} from '@sveltier/ui';
	import { SIDES, STATUSES, trades, type Side, type Status, type Trade } from '#lib/market.js';

	const PER_PAGE = 10;

	// The filters: a chip per side and status, on when its trades show, and a date range.
	let sides = $state<Side[]>([...SIDES]);
	let statuses = $state<Status[]>([...STATUSES]);
	let start = $state<string | null>(null);
	let end = $state<string | null>(null);
	let current = $state(1);
	// The table sorts the rows it is given, so with pages the list is sorted here first, as the
	// table would sort it, and each page is cut from the sorted list.
	let sortBy = $state<TableSort | undefined>();

	const shown = $derived(
		trades.filter(
			(t) =>
				sides.includes(t.side) &&
				statuses.includes(t.status) &&
				(!start || t.date >= start) &&
				(!end || t.date <= end)
		)
	);
	const sorted = $derived.by(() => {
		if (!sortBy) return shown;
		const key = sortBy.column as keyof Trade;
		const sign = sortBy.direction === 'ascending' ? 1 : -1;
		return shown.toSorted((a, b) => {
			const x = a[key];
			const y = b[key];
			return (
				sign *
				(typeof x === 'number' && typeof y === 'number'
					? x - y
					: String(x).localeCompare(String(y)))
			);
		});
	});
	const pages = $derived(Math.max(1, Math.ceil(sorted.length / PER_PAGE)));
	const rows = $derived(sorted.slice((current - 1) * PER_PAGE, current * PER_PAGE));

	// A filter that changes the list starts it over at its first page.
	function toggle<T>(list: T[], item: T, on: boolean): T[] {
		current = 1;
		return on ? [...list, item] : list.filter((x) => x !== item);
	}

	const STATUS_COLOR = { Filled: 'success', Open: 'info', Cancelled: 'neutral' } as const;

	const columns: TableColumn<Trade>[] = [
		{ key: 'id', label: 'Trade', rowHeader: true },
		{ key: 'date', label: 'Date', sort: true, align: 'start', stack: 'secondary' },
		{ key: 'symbol', label: 'Symbol', sort: true },
		{ key: 'side', label: 'Side', cell: side },
		{ key: 'quantity', label: 'Quantity' },
		{ key: 'price', label: 'Price', sort: true, cell: price, stack: 'primary' },
		{ key: 'status', label: 'Status', cell: status }
	];
</script>

{#snippet side(t: Trade)}
	<span class={t.side === 'Buy' ? 'buy' : 'sell'}>{t.side}</span>
{/snippet}

{#snippet price(t: Trade)}
	<Amount value={t.price} format={{ style: 'currency', currency: 'USD' }} />
{/snippet}

{#snippet status(t: Trade)}
	<Chip size="sm" variant="tonal" color={STATUS_COLOR[t.status]}>{t.status}</Chip>
{/snippet}

<svelte:head><title>Activity · Desk</title></svelte:head>

<div class="page">
	<h1>Activity</h1>

	<div class="filters" role="group" aria-label="Filters">
		<div class="chips">
			{#each SIDES as s (s)}
				<Chip selected={sides.includes(s)} onchange={(on) => (sides = toggle(sides, s, on))}
					>{s}</Chip
				>
			{/each}
			{#each STATUSES as s (s)}
				<Chip
					selected={statuses.includes(s)}
					onchange={(on) => (statuses = toggle(statuses, s, on))}>{s}</Chip
				>
			{/each}
		</div>
		<DateRangePicker label="Dates" bind:start bind:end onchange={() => (current = 1)} />
	</div>

	<Table aria-label="Trades" {columns} items={rows} itemKey="id" stack="md" bind:sortBy />

	{#if pages > 1}
		<Pagination count={pages} bind:page={current} />
	{/if}
</div>

<style>
	.page {
		display: grid;
		gap: var(--sv-space-21);
		padding: var(--sv-space-21);
	}
	h1 {
		margin: 0;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		justify-content: space-between;
		gap: var(--sv-space-13);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sv-space-8);
	}
	.buy {
		color: var(--sv-color-up);
	}
	.sell {
		color: var(--sv-color-down);
	}
</style>
