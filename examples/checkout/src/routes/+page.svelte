<script lang="ts">
	import {
		Amount,
		Button,
		Checkbox,
		Form,
		LedgerRow,
		NativeSelect,
		RadioGroup,
		Receipt,
		TextField
	} from '@sveltier/ui';
	import {
		cardNumber,
		COUNTRIES,
		expiry,
		postcode,
		securityCode,
		type Country
	} from '#lib/checks.js';
	import { CURRENCY, DELIVERY, getOrder } from '#lib/order.svelte.js';
	import OrderSummary from './OrderSummary.svelte';

	type Payment = 'card' | 'transfer';

	const order = getOrder();
	const money = { style: 'currency', currency: CURRENCY } as const;
	const euros = new Intl.NumberFormat('en', { ...money, maximumFractionDigits: 0 });
	/** How long the fake payment takes, so the button's busy state shows. */
	const PROCESSING_MS = 1200;

	let email = $state('');
	let country = $state<Country | null>('FR');
	let payment = $state<Payment>('card');
	let paying = $state(false);
	/** The order as placed: the receipt replaces the form. */
	let placed = $state<{ number: string; email: string; total: number; delivery: string }>();

	const deliveryOptions = DELIVERY.map(({ value, label, hint }) => ({ value, label, hint }));
	/** What each delivery method costs for this order, shown at the end of its radio. */
	const deliveryPrices = $derived(
		new Map(
			DELIVERY.map((method) => {
				const free = 'freeFrom' in method && order.subtotal >= method.freeFrom;
				return [method.value, method.price === 0 || free ? 'Free' : euros.format(method.price)];
			})
		)
	);

	async function pay(event: SubmitEvent) {
		event.preventDefault();
		paying = true;
		await new Promise((resolve) => setTimeout(resolve, PROCESSING_MS));
		placed = {
			number: `AN-${Math.floor(100000 + Math.random() * 900000)}`,
			email,
			total: order.total,
			delivery: DELIVERY.find((d) => d.value === order.delivery)?.label ?? ''
		};
		paying = false;
		window.scrollTo({ top: 0 });
	}
</script>

<svelte:head><title>Checkout · Atelier Nord</title></svelte:head>

<div class="page">
	{#if placed}
		<div class="done">
			<h1>Thank you</h1>
			<p>A confirmation is on its way to {placed.email}.</p>
			<Receipt
				title="Order {placed.number}"
				subtitle="Paid by {payment === 'card' ? 'card' : 'bank transfer'}"
				level={2}
			>
				<LedgerRow label="Delivery">{placed.delivery}</LedgerRow>
				<LedgerRow label="Total" value={placed.total} format={money} total />
				{#snippet footer()}
					<Button variant="outlined" onclick={() => window.location.reload()}
						>Back to the shop</Button
					>
				{/snippet}
			</Receipt>
		</div>
	{:else}
		<h1>Checkout</h1>
		<div class="layout">
			<div class="aside"><OrderSummary /></div>

			<Form class="form" disabled={paying} onsubmit={pay}>
				<section aria-labelledby="contact-title">
					<h2 id="contact-title">Contact</h2>
					<TextField label="Email" type="email" autocomplete="email" required bind:value={email} />
					<Checkbox label="Email me about new collections" />
				</section>

				<section aria-labelledby="address-title">
					<h2 id="address-title">Delivery address</h2>
					<TextField label="Full name" autocomplete="name" required />
					<TextField label="Address" autocomplete="address-line1" required />
					<TextField label="Apartment, floor" hint="Optional" autocomplete="address-line2" />
					<div class="row">
						<TextField
							label="Postcode"
							autocomplete="postal-code"
							required
							rules={[postcode(country)]}
						/>
						<TextField label="City" autocomplete="address-level2" required />
					</div>
					<NativeSelect
						label="Country"
						options={COUNTRIES}
						autocomplete="country"
						required
						bind:value={country}
					/>
					<TextField label="Phone" type="tel" hint="Optional, for the courier" autocomplete="tel" />
				</section>

				<section aria-labelledby="delivery-title">
					<h2 id="delivery-title">Delivery</h2>
					<RadioGroup
						aria-labelledby="delivery-title"
						options={deliveryOptions}
						bind:value={order.delivery}
					>
						{#snippet append(option)}
							{deliveryPrices.get(option.value)}
						{/snippet}
					</RadioGroup>
				</section>

				<section aria-labelledby="payment-title">
					<h2 id="payment-title">Payment</h2>
					<RadioGroup
						aria-labelledby="payment-title"
						inline
						options={[
							{ value: 'card', label: 'Card' },
							{ value: 'transfer', label: 'Bank transfer' }
						]}
						bind:value={payment}
					/>
					{#if payment === 'card'}
						<TextField
							label="Card number"
							inputmode="numeric"
							autocomplete="cc-number"
							required
							rules={[cardNumber]}
						/>
						<div class="row">
							<TextField
								label="Expiry"
								hint="MM/YY"
								autocomplete="cc-exp"
								required
								rules={[(value) => expiry(value)]}
							/>
							<TextField
								label="Security code"
								inputmode="numeric"
								autocomplete="cc-csc"
								required
								rules={[securityCode]}
							/>
						</div>
					{:else}
						<p class="note">
							You get our bank details by email. We send your order once the transfer arrives,
							usually within two working days.
						</p>
					{/if}
				</section>

				<Checkbox label="I accept the terms of sale" required />

				<Button type="submit" size="lg" block loading={paying} disabled={!order.lines.length}>
					Pay <Amount value={order.total} format={money} />
				</Button>
			</Form>
		</div>
	{/if}
</div>

<style>
	.page {
		box-sizing: border-box;
		inline-size: 100%;
		max-inline-size: 72rem;
		margin-inline: auto;
		padding: var(--sv-space-21);
	}
	h1 {
		margin: 0 0 var(--sv-space-34);
		font-family: var(--sv-font-display);
		font-size: var(--sv-text-headline);
		font-weight: var(--sv-weight-regular);
	}
	/* The summary first on a phone; beside the form, and kept in view, on a wide screen. */
	.layout {
		display: grid;
		gap: var(--sv-space-34);
	}
	@media (min-width: 60rem) {
		.layout {
			grid-template-columns: minmax(0, 1.618fr) minmax(0, 1fr);
			align-items: start;
		}
		.aside {
			grid-column: 2;
			grid-row: 1;
			position: sticky;
			inset-block-start: var(--sv-space-89);
		}
	}
	.layout :global(.form) {
		display: grid;
		gap: var(--sv-space-34);
	}
	section {
		display: grid;
		gap: var(--sv-space-13);
	}
	h2 {
		margin: 0 0 var(--sv-space-5);
		font-family: var(--sv-font-display);
		font-size: var(--sv-text-xl);
		font-weight: var(--sv-weight-regular);
	}
	.row {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
		gap: var(--sv-space-13);
	}
	.note,
	.done p {
		margin: 0;
		color: var(--sv-color-text-muted);
	}
	.done {
		display: grid;
		gap: var(--sv-space-21);
		max-inline-size: 36rem;
	}
	.done h1 {
		margin: 0;
	}
</style>
