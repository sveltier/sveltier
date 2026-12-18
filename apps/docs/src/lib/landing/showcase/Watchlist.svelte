<script lang="ts">
	// A watchlist that ticks while it is on screen: fresh quote objects every tick, kept in place
	// by itemKey, each price flashing the way it moved.
	import { Amount, Delta, Table, type TableColumn } from '@sveltier/ui';
	import { onMount } from 'svelte';

	type Quote = { symbol: string; name: string; open: number; last: number };

	const TICK = 1618;
	const PERCENT = { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 } as const;

	let quotes = $state<Quote[]>([
		{ symbol: 'BTC', name: 'Bitcoin', open: 97120, last: 98410.5 },
		{ symbol: 'ETH', name: 'Ether', open: 3640, last: 3588.2 },
		{ symbol: 'EUR/USD', name: 'Euro', open: 1.0412, last: 1.0436 },
		{ symbol: 'XAU', name: 'Gold, ounce', open: 2648, last: 2661.4 },
		{ symbol: 'SPX', name: 'S&P 500', open: 6051, last: 6032.7 }
	]);
	let root = $state<HTMLElement | null>(null);

	const columns: TableColumn<Quote>[] = [
		{ key: 'symbol', label: 'Market', rowHeader: true, cell: market },
		{ key: 'last', label: 'Last', sort: true, cell: last },
		{ key: 'open', label: 'Today', cell: change }
	];

	// A step of up to 0.2% either way, rounded to the quote's own precision.
	function step(quote: Quote): Quote {
		const digits = quote.last < 10 ? 4 : 2;
		const next = quote.last * (1 + (Math.random() - 0.5) * 0.004);
		return { ...quote, last: Number(next.toFixed(digits)) };
	}

	onMount(() => {
		let timer: ReturnType<typeof setInterval> | undefined;
		const observer = new IntersectionObserver(([entry]) => {
			clearInterval(timer);
			if (entry?.isIntersecting) timer = setInterval(() => (quotes = quotes.map(step)), TICK);
		});
		if (root) observer.observe(root);
		return () => {
			observer.disconnect();
			clearInterval(timer);
		};
	});
</script>

{#snippet market(quote: Quote)}
	<span class="landing-market">
		<b>{quote.symbol}</b>
		<span>{quote.name}</span>
	</span>
{/snippet}

{#snippet last(quote: Quote)}
	<Amount value={quote.last} decimals={quote.last < 10 ? 4 : 2} flash />
{/snippet}

{#snippet change(quote: Quote)}
	<Delta value={(quote.last - quote.open) / quote.open} format={PERCENT} arrow />
{/snippet}

<div bind:this={root}>
	<Table aria-label="Watchlist" {columns} items={quotes} itemKey="symbol" density="compact" />
</div>
