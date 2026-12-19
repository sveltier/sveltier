<script lang="ts">
	import { page } from '$app/state';
	import {
		Amount,
		Button,
		Card,
		Col,
		Delta,
		Dialog,
		Ledger,
		LedgerRow,
		Odometer,
		Row,
		Table,
		Tabs,
		useToast,
		type TableColumn,
		type TabsItem
	} from '@sveltier/ui';
	import {
		CASH,
		positions as samplePositions,
		quotes as sampleQuotes,
		step,
		type Position,
		type Quote,
		type Watchlist
	} from '#lib/market.js';

	const toast = useToast();
	const usd = { style: 'currency', currency: 'USD' } as const;
	const PERCENT = { style: 'percent', minimumFractionDigits: 2 } as const;

	let positions = $state(samplePositions);
	let quotes = $state(sampleQuotes);
	let watchlist = $state<Watchlist>('crypto');

	// The position whose detail shows under its row, by symbol. The command palette opens one
	// through the address, /?position=NVDA.
	let expanded = $state(page.url.searchParams.get('position'));
	$effect(() => {
		const symbol = page.url.searchParams.get('position');
		if (symbol) expanded = symbol;
	});

	// The position waiting for the user to confirm its closing, if any.
	let closing = $state<Position | null>(null);

	// The market moves: new prices every second and a half, as a socket would send them.
	$effect(() => {
		const timer = setInterval(() => {
			positions = positions.map((p) => ({ ...p, last: step(p.last, p.last > 1000 ? 0 : 2) }));
			quotes = {
				crypto: quotes.crypto.map(move),
				equities: quotes.equities.map(move),
				fx: quotes.fx.map(move)
			};
		}, 1500);
		return () => clearInterval(timer);
	});

	function move(quote: Quote): Quote {
		return { ...quote, last: step(quote.last, quote.decimals) };
	}

	const invested = $derived(positions.reduce((sum, p) => sum + p.quantity * p.last, 0));
	const today = $derived(positions.reduce((sum, p) => sum + p.quantity * (p.last - p.close), 0));
	const unrealized = $derived(
		positions.reduce((sum, p) => sum + p.quantity * (p.last - p.cost), 0)
	);
	const value = $derived(invested + CASH);

	const columns: TableColumn<Position>[] = [
		{ key: 'symbol', label: 'Symbol', rowHeader: true },
		{ key: 'name', label: 'Name', stack: 'secondary' },
		{ key: 'quantity', label: 'Quantity', sort: true },
		{ key: 'last', label: 'Last', sort: true, cell: last },
		{
			id: 'value',
			label: 'Value',
			value: (p) => p.quantity * p.last,
			sort: true,
			cell: worth,
			stack: 'primary'
		},
		{
			id: 'change',
			label: 'Today',
			value: (p) => p.last / p.close - 1,
			sort: true,
			cell: change,
			stack: 'primary'
		}
	];

	const WATCHLIST_TABS: TabsItem<Watchlist>[] = [
		{ value: 'crypto', label: 'Crypto' },
		{ value: 'equities', label: 'Equities' },
		{ value: 'fx', label: 'FX' }
	];

	const quoteColumns: TableColumn<Quote>[] = [
		{ key: 'symbol', label: 'Symbol', rowHeader: true },
		{ key: 'last', label: 'Last', cell: quoteLast },
		{ id: 'change', label: 'Change', value: (q) => q.last / q.close - 1, cell: quoteChange }
	];

	function confirmClose() {
		const position = closing;
		if (!position) return;
		const index = positions.indexOf(position);
		positions = positions.filter((p) => p !== position);
		closing = null;
		expanded = null;
		toast.show(`${position.symbol} position closed`, {
			action: {
				label: 'Undo',
				onclick: () => (positions = positions.toSpliced(index, 0, position))
			}
		});
	}
</script>

{#snippet last(p: Position)}
	<Amount value={p.last} decimals={p.last > 1000 ? 0 : 2} flash />
{/snippet}

{#snippet worth(p: Position)}
	<Amount value={p.quantity * p.last} format={usd} decimals={0} />
{/snippet}

{#snippet change(p: Position)}
	<Delta value={p.last / p.close - 1} format={PERCENT} />
{/snippet}

{#snippet quoteLast(q: Quote)}
	<Amount value={q.last} decimals={q.decimals} flash />
{/snippet}

{#snippet quoteChange(q: Quote)}
	<Delta value={q.last / q.close - 1} format={PERCENT} />
{/snippet}

{#snippet detail(p: Position, close: () => void)}
	<div class="detail">
		<Ledger density="compact">
			<LedgerRow label="Average cost" value={p.cost} format={usd} />
			<LedgerRow label="Cost basis" value={p.quantity * p.cost} format={usd} />
			<LedgerRow label="Market value" value={p.quantity * p.last} format={usd} />
			<LedgerRow label="Unrealized">
				<Delta value={p.quantity * (p.last - p.cost)} format={usd} />
			</LedgerRow>
			<LedgerRow
				label="Weight"
				value={(p.quantity * p.last) / value}
				format={{ style: 'percent', maximumFractionDigits: 1 }}
			/>
		</Ledger>
		<div class="detail__actions">
			<Button variant="text" color="neutral" onclick={close}>Hide</Button>
			<Button variant="tonal" color="error" onclick={() => (closing = p)}>Close position</Button>
		</div>
	</div>
{/snippet}

<svelte:head><title>Overview · Desk</title></svelte:head>

<div class="page">
	<h1>Overview</h1>

	<Row>
		<Col cols={6} lg={3}>
			<Card title="Net value" level={2} variant="outlined">
				<p class="figure"><Odometer {value} format={usd} decimals={0} /></p>
			</Card>
		</Col>
		<Col cols={6} lg={3}>
			<Card title="Today" level={2} variant="outlined">
				<p class="figure"><Delta value={today} format={usd} decimals={0} arrow /></p>
			</Card>
		</Col>
		<Col cols={6} lg={3}>
			<Card title="Unrealized" level={2} variant="outlined">
				<p class="figure"><Delta value={unrealized} format={usd} decimals={0} /></p>
			</Card>
		</Col>
		<Col cols={6} lg={3}>
			<Card title="Cash" level={2} variant="outlined">
				<p class="figure"><Amount value={CASH} format={usd} /></p>
			</Card>
		</Col>
	</Row>

	<Row>
		<Col cols={12} lg={8}>
			<section aria-labelledby="positions">
				<h2 id="positions">Positions</h2>
				<!-- Below 600px of its box, each row shows as a block: the symbol, value and change. -->
				<Table
					aria-labelledby="positions"
					{columns}
					items={positions}
					itemKey="symbol"
					stack="sm"
					{detail}
					bind:expanded
				/>
			</section>
		</Col>
		<Col cols={12} lg={4}>
			<section aria-labelledby="watchlist">
				<h2 id="watchlist">Watchlist</h2>
				<Tabs aria-label="Markets" items={WATCHLIST_TABS} mark="background" bind:value={watchlist}>
					{#snippet panel(tab)}
						<Table
							aria-label="{tab.label} quotes"
							columns={quoteColumns}
							items={quotes[tab.value]}
							itemKey="symbol"
							size="sm"
							density="compact"
						/>
					{/snippet}
				</Tabs>
			</section>
		</Col>
	</Row>
</div>

<Dialog
	title="Close {closing?.symbol} position?"
	open={closing !== null}
	onclose={() => (closing = null)}
>
	{#if closing}
		<p>
			Sell {closing.quantity}
			{closing.symbol} at market, about
			<Amount value={closing.quantity * closing.last} format={usd} />.
		</p>
	{/if}
	{#snippet actions({ close })}
		<Button variant="text" onclick={close}>Keep it</Button>
		<Button color="error" onclick={confirmClose}>Close position</Button>
	{/snippet}
</Dialog>

<style>
	.page {
		display: grid;
		gap: var(--sv-space-21);
		padding: var(--sv-space-21);
	}
	h1,
	h2 {
		margin: 0;
	}
	h2 {
		margin-block-end: var(--sv-space-8);
		font-size: var(--sv-text-lg);
	}
	.figure {
		margin: 0;
		font-size: var(--sv-text-xl);
	}
	.detail {
		display: grid;
		gap: var(--sv-space-13);
		max-inline-size: 28rem;
	}
	.detail__actions {
		display: flex;
		gap: var(--sv-space-8);
		justify-content: end;
	}
</style>
