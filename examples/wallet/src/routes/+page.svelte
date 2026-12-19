<script lang="ts">
	import { mdiArrowDown, mdiPlus, mdiSend } from '@mdi/js';
	import { Amount, Avatar, Button, Card, Icon, List, ListItem, useToast } from '@sveltier/ui';
	import { dayName, initials, money } from '#lib/format.js';
	import { getWallet, type Transaction } from '#lib/wallet.svelte.js';

	const wallet = getWallet();
	const toast = useToast();

	// The transactions by day, newest first, each day under its own heading.
	const days = $derived(
		Object.entries(Object.groupBy(wallet.transactions, (t) => t.date)) as [string, Transaction[]][]
	);
</script>

<svelte:head><title>Home · Pocket</title></svelte:head>

<h1 class="visually-hidden">Home</h1>

<Card variant="tonal" color="primary" title="Balance" level={2}>
	<p class="balance"><Amount value={wallet.balance} format={money} /></p>
	{#snippet actions()}
		<Button href="/send">
			{#snippet prepend()}<Icon path={mdiSend} />{/snippet}
			Send
		</Button>
		<Button variant="outlined" onclick={() => toast.show('Your request link is copied')}>
			{#snippet prepend()}<Icon path={mdiArrowDown} />{/snippet}
			Request
		</Button>
		<Button variant="text" onclick={() => toast.show('Top-ups are not part of this demo')}>
			{#snippet prepend()}<Icon path={mdiPlus} />{/snippet}
			Top up
		</Button>
	{/snippet}
</Card>

<section aria-labelledby="activity">
	<h2 id="activity">Activity</h2>
	{#each days as [date, transactions] (date)}
		<h3>{dayName(date)}</h3>
		<List>
			{#each transactions as t (t.id)}
				<ListItem title={t.title} subtitle={t.category}>
					{#snippet prepend()}<Avatar>{initials(t.title)}</Avatar>{/snippet}
					{#snippet detail()}
						<Amount
							value={t.amount}
							format={{ ...money, signDisplay: 'exceptZero' }}
							class={t.amount > 0 ? 'in' : undefined}
						/>
					{/snippet}
				</ListItem>
			{/each}
		</List>
	{/each}
</section>

<style>
	.balance {
		margin: 0;
		font-size: var(--sv-text-headline);
	}
	section {
		margin-block-start: var(--sv-space-34);
	}
	h2 {
		margin: 0;
		font-size: var(--sv-text-lg);
	}
	h3 {
		margin: var(--sv-space-21) 0 var(--sv-space-5);
		color: var(--sv-color-text-muted);
		font-size: var(--sv-text-sm);
		font-weight: var(--sv-weight-medium);
	}
	section :global(.in) {
		color: var(--sv-color-up);
	}
	.visually-hidden {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
