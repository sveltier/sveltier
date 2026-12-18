<script lang="ts">
	import {
		Amount,
		Card,
		Chip,
		Guilloche,
		ProgressLinear,
		SecureMask,
		Slider,
		Switch,
		useToast
	} from '@sveltier/ui';
	import { money } from '#lib/format.js';
	import { CARD, getWallet } from '#lib/wallet.svelte.js';

	const wallet = getWallet();
	const toast = useToast();

	const euros = new Intl.NumberFormat('en', { ...money, maximumFractionDigits: 0 });
	const spent = $derived(wallet.spentThisMonth);
	const used = $derived(Math.min(100, (spent / wallet.limit) * 100));
</script>

<svelte:head><title>Cards · Pocket</title></svelte:head>

<h1>Cards</h1>

<div class="stack">
	<!-- The card itself: the number masked down to its last four digits, revealed on request. -->
	<div class="face" class:frozen={wallet.cardFrozen}>
		<Guilloche class="face__art" pattern="waves" lines={10} />
		<div class="face__top">
			<span class="face__brand">Pocket</span>
			{#if wallet.cardFrozen}<Chip size="sm" variant="tonal">Frozen</Chip>{/if}
		</div>
		<SecureMask
			class="face__number"
			label="Card number"
			value={CARD.number}
			toggle
			hideAfter={30_000}
		/>
		<div class="face__bottom">
			<span>{CARD.holder}</span>
			<span>Expires {CARD.expires}</span>
		</div>
	</div>

	<Card title="This month" level={2}>
		<p class="spent">
			<Amount value={spent} format={money} />
			<span class="muted">of <Amount value={wallet.limit} format={money} /></span>
		</p>
		<ProgressLinear
			value={used}
			label="Spent of the monthly limit"
			color={used >= 90 ? 'error' : 'primary'}
		/>
	</Card>

	<Card title="Controls" level={2}>
		<div class="controls">
			<Switch
				label="Freeze card"
				hint="Stops every card payment until you turn it back on."
				bind:checked={wallet.cardFrozen}
				onchange={(frozen) => toast.show(frozen ? 'Card frozen' : 'Card unfrozen')}
			/>
			<Switch
				label="Online payments"
				hint="Payments on websites and in apps."
				disabled={wallet.cardFrozen}
				bind:checked={wallet.onlinePayments}
			/>
			<Slider
				label="Monthly limit"
				min={100}
				max={5_000}
				step={100}
				format={(value) => euros.format(value)}
				bind:value={wallet.limit}
			/>
		</div>
	</Card>
</div>

<style>
	.stack {
		display: grid;
		gap: var(--sv-space-21);
	}
	h1 {
		margin: 0 0 var(--sv-space-21);
		font-size: var(--sv-text-xl);
	}
	.face {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		display: grid;
		align-content: space-between;
		gap: var(--sv-space-21);
		aspect-ratio: 1.586;
		max-inline-size: 24rem;
		padding: var(--sv-space-21);
		border-radius: var(--sv-radius-lg);
		background: linear-gradient(
			135deg,
			var(--sv-color-primary),
			oklch(from var(--sv-color-primary) calc(l - 0.12) c calc(h + 40))
		);
		color: var(--sv-on-primary);
		box-shadow: var(--sv-shadow);
		transition: filter var(--sv-duration-normal) var(--sv-ease);
	}
	.face.frozen {
		filter: grayscale(1);
	}
	.face :global(.face__art) {
		position: absolute;
		inset: 0;
		z-index: -1;
		/* Lines in the card's text colour, which no Color names. */
		--sv-color: var(--sv-on-primary);
	}
	.face__top,
	.face__bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sv-space-8);
	}
	.face__brand {
		font-weight: var(--sv-weight-semibold);
		font-size: var(--sv-text-lg);
	}
	.face :global(.face__number) {
		font-family: var(--sv-font-data);
		font-size: var(--sv-text-lg);
		letter-spacing: 0.08em;
	}
	/* The reveal button in the card's text colour: SecureMask has no colour of its own to set. */
	.face :global(.sv-secure-mask__toggle) {
		--sv-color: var(--sv-on-primary);
	}
	.face__bottom {
		font-size: var(--sv-text-sm);
	}
	.spent {
		display: flex;
		align-items: baseline;
		gap: var(--sv-space-8);
		margin: 0 0 var(--sv-space-13);
		font-size: var(--sv-text-lg);
	}
	.muted {
		color: var(--sv-color-text-muted);
		font-size: var(--sv-text-sm);
	}
	.controls {
		display: grid;
		gap: var(--sv-space-21);
	}
</style>
