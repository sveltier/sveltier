<script lang="ts">
	import { mdiClose } from '@mdi/js';
	import {
		Amount,
		Button,
		Guilloche,
		Icon,
		Ledger,
		LedgerRow,
		NumberField,
		TextField,
		useToast
	} from '@sveltier/ui';
	import { CURRENCY, getOrder, PROMO, type Line } from '#lib/order.svelte.js';

	const order = getOrder();
	const toast = useToast();
	const money = { style: 'currency', currency: CURRENCY } as const;

	let code = $state('');
	let codeError = $state<string>();

	function remove(line: Line) {
		const undo = order.remove(line.product.id);
		toast.show(`${line.product.name} removed`, { action: { label: 'Undo', onclick: undo } });
	}

	function apply() {
		codeError = order.apply(code) ? undefined : 'This code is not valid';
		if (!codeError) code = '';
	}
</script>

<section class="summary" aria-labelledby="summary-title">
	<h2 id="summary-title">Your order</h2>

	{#if order.lines.length}
		<ul class="lines">
			{#each order.lines as line (line.product.id)}
				<li class="line">
					<div class="thumb"><Guilloche lines={line.product.turns} /></div>
					<div class="line__text">
						<p class="line__name">{line.product.name}</p>
						<p class="line__detail">{line.product.detail}</p>
						<NumberField
							aria-label="Quantity of {line.product.name}"
							size="sm"
							min={1}
							max={5}
							step={1}
							bind:value={() => line.quantity, (value) => (line.quantity = value ?? 1)}
							class="line__quantity"
						/>
					</div>
					<div class="line__end">
						<Amount value={line.product.price * line.quantity} format={money} />
						<Button
							icon
							size="sm"
							variant="text"
							color="neutral"
							aria-label="Remove {line.product.name}"
							onclick={() => remove(line)}
						>
							<Icon path={mdiClose} />
						</Button>
					</div>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="empty">Your bag is empty.</p>
	{/if}

	{#if order.promo}
		<p class="promo">Code <strong>{order.promo}</strong> applied: 10% off.</p>
	{:else}
		<TextField
			label="Promo code"
			hint="Try {PROMO.code}."
			error={codeError}
			bind:value={code}
			onkeydown={(event: KeyboardEvent) => {
				if (event.key === 'Enter') {
					event.preventDefault();
					apply();
				}
			}}
		>
			{#snippet append()}
				<Button size="sm" variant="text" disabled={!code.trim()} onclick={apply}>Apply</Button>
			{/snippet}
		</TextField>
	{/if}

	<Ledger>
		<LedgerRow label="Subtotal" value={order.subtotal} format={money} />
		{#if order.discount}<LedgerRow label="Discount" value={-order.discount} format={money} />{/if}
		<LedgerRow label="Delivery">
			{#if order.shipping}<Amount value={order.shipping} format={money} />{:else}Free{/if}
		</LedgerRow>
		<LedgerRow label="Total" value={order.total} format={money} total />
	</Ledger>
	<p class="vat">Including <Amount value={order.vat} format={money} /> VAT</p>
</section>

<style>
	.summary {
		display: grid;
		gap: var(--sv-space-21);
		padding: var(--sv-space-21);
		border: var(--sv-hairline) solid var(--sv-color-border);
		background: var(--sv-color-surface);
	}
	h2 {
		margin: 0;
		font-family: var(--sv-font-display);
		font-size: var(--sv-text-xl);
		font-weight: var(--sv-weight-regular);
	}
	.lines {
		display: grid;
		gap: var(--sv-space-21);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.line {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: var(--sv-space-13);
		align-items: start;
	}
	.thumb {
		position: relative;
		overflow: hidden;
		inline-size: 4.25rem;
		aspect-ratio: 1;
		background: var(--sv-color-surface-raised);
	}
	.thumb :global(svg) {
		position: absolute;
		inset: 0;
	}
	.line__name,
	.line__detail,
	.empty,
	.promo,
	.vat {
		margin: 0;
	}
	.line__detail,
	.vat {
		color: var(--sv-color-text-muted);
		font-size: var(--sv-text-sm);
	}
	.line__text :global(.line__quantity) {
		max-inline-size: 8rem;
		margin-block-start: var(--sv-space-8);
	}
	.line__end {
		display: grid;
		justify-items: end;
		gap: var(--sv-space-5);
	}
	.vat {
		margin-block-start: calc(-1 * var(--sv-space-13));
		text-align: end;
	}
</style>
