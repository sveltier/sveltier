<script lang="ts">
	import { mdiMagnify } from '@mdi/js';
	import {
		Amount,
		AmountInput,
		Avatar,
		Button,
		Card,
		Form,
		Icon,
		Ledger,
		LedgerRow,
		List,
		ListItem,
		PinPad,
		Receipt,
		Stepper,
		TextField,
		type StepperItem
	} from '@sveltier/ui';
	import { dayName, initials, money } from '#lib/format.js';
	import {
		contacts,
		DEMO_PIN,
		getWallet,
		type Contact,
		type Transaction
	} from '#lib/wallet.svelte.js';

	type Step = 'to' | 'amount' | 'review' | 'pin';

	const STEPS: StepperItem<Step>[] = [
		{ value: 'to', label: 'Recipient' },
		{ value: 'amount', label: 'Amount' },
		{ value: 'review', label: 'Review' },
		{ value: 'pin', label: 'Confirm' }
	];
	/** Wrong PINs allowed before the payment is called off. */
	const TRIES = 3;

	const wallet = getWallet();

	let step = $state<Step>('to');
	let query = $state('');
	let to = $state<Contact>();
	let amount = $state<number | null>(null);
	let note = $state('');
	let pin = $state('');
	let triesLeft = $state(TRIES);
	let pinError = $state<string>();
	/** The payment once it has gone: the receipt replaces the steps. */
	let sent = $state<Transaction>();

	const found = $derived.by(() => {
		const words = query.trim().toLowerCase();
		return contacts.filter((c) => `${c.name} ${c.handle}`.toLowerCase().includes(words));
	});

	function choose(contact: Contact) {
		to = contact;
		step = 'amount';
	}

	function confirm(entered: string) {
		if (!to || amount === null) return;
		if (entered === DEMO_PIN) {
			sent = wallet.send(to, amount, note.trim());
			return;
		}
		triesLeft -= 1;
		pin = '';
		pinError =
			triesLeft > 0
				? `Wrong PIN, ${triesLeft} ${triesLeft === 1 ? 'try' : 'tries'} left`
				: 'Too many wrong PINs. The payment was not sent.';
	}

	function restart() {
		step = 'to';
		query = '';
		to = undefined;
		amount = null;
		note = '';
		pin = '';
		triesLeft = TRIES;
		pinError = undefined;
		sent = undefined;
	}
</script>

<svelte:head><title>Send · Pocket</title></svelte:head>

<h1>Send money</h1>

{#if sent && to}
	<Receipt
		title="Money sent"
		subtitle="Ref. {sent.id.toUpperCase()} · {dayName(sent.date)}"
		level={2}
	>
		<LedgerRow label="To">{to.name}</LedgerRow>
		{#if sent.category !== 'Transfer'}<LedgerRow label="Note">{sent.category}</LedgerRow>{/if}
		<LedgerRow label="Amount" value={-sent.amount} format={money} />
		<LedgerRow label="Fee" value={0} format={money} />
		<LedgerRow label="Total" value={-sent.amount} format={money} total />
		{#snippet footer()}
			<div class="actions">
				<Button href="/">Done</Button>
				<Button variant="text" onclick={restart}>Send more</Button>
			</div>
		{/snippet}
	</Receipt>
{:else}
	<Stepper aria-label="Send money" items={STEPS} bind:value={step} />

	<div class="step">
		{#if step === 'to'}
			<TextField label="Search people" type="search" bind:value={query}>
				{#snippet prepend()}<Icon path={mdiMagnify} />{/snippet}
			</TextField>
			{#if found.length}
				<List aria-label="People">
					{#each found as contact (contact.id)}
						<ListItem
							title={contact.name}
							subtitle={contact.handle}
							active={contact.id === to?.id}
							onclick={() => choose(contact)}
						>
							{#snippet prepend()}<Avatar>{initials(contact.name)}</Avatar>{/snippet}
						</ListItem>
					{/each}
				</List>
			{:else}
				<p class="empty">No one matches “{query}”.</p>
			{/if}
		{:else if step === 'amount' && to}
			<Form
				onsubmit={(event) => {
					event.preventDefault();
					step = 'review';
				}}
			>
				<p class="to">
					To <strong>{to.name}</strong>
					<span class="muted">{to.handle}</span>
				</p>
				<AmountInput
					label="Amount"
					min={0.01}
					max={wallet.balance}
					step={0.01}
					format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
					required
					bind:value={amount}
				>
					{#snippet append()}<span class="muted">EUR</span>{/snippet}
				</AmountInput>
				<p class="available">
					Available: <Amount value={wallet.balance} format={money} />
				</p>
				<TextField
					label="Note"
					hint="Optional. {to.name.split(' ')[0]} sees it."
					maxlength={60}
					bind:value={note}
				/>
				<div class="actions">
					<Button type="submit">Review</Button>
					<Button variant="text" onclick={() => (step = 'to')}>Back</Button>
				</div>
			</Form>
		{:else if step === 'review' && to && amount !== null}
			<Card variant="outlined" title="Check the payment" level={2}>
				<Ledger>
					<LedgerRow label="To">{to.name} ({to.handle})</LedgerRow>
					{#if note.trim()}<LedgerRow label="Note">{note.trim()}</LedgerRow>{/if}
					<LedgerRow label="Amount" value={amount} format={money} />
					<LedgerRow label="Fee" value={0} format={money} />
					<LedgerRow label="Total" value={amount} format={money} total />
				</Ledger>
				{#snippet actions()}
					<Button onclick={() => (step = 'pin')}>Confirm with PIN</Button>
					<Button variant="text" onclick={() => (step = 'amount')}>Change</Button>
				{/snippet}
			</Card>
		{:else if step === 'pin'}
			<div class="pin">
				<PinPad
					label="Enter your PIN"
					bind:value={pin}
					error={pinError}
					disabled={triesLeft === 0}
					shuffle={wallet.shufflePin}
					oncomplete={confirm}
				/>
				{#if triesLeft === 0}
					<Button variant="outlined" onclick={restart}>Start again</Button>
				{:else}
					<p class="muted">This demo's PIN is {DEMO_PIN}.</p>
				{/if}
			</div>
		{/if}
	</div>
{/if}

<style>
	h1 {
		margin: 0 0 var(--sv-space-21);
		font-size: var(--sv-text-xl);
	}
	.step {
		display: grid;
		gap: var(--sv-space-13);
		margin-block-start: var(--sv-space-34);
	}
	.step :global(form) {
		display: grid;
		gap: var(--sv-space-13);
	}
	.to,
	.available,
	.empty {
		margin: 0;
	}
	.available {
		margin-block-start: calc(-1 * var(--sv-space-5));
		color: var(--sv-color-text-muted);
		font-size: var(--sv-text-sm);
	}
	.muted {
		color: var(--sv-color-text-muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sv-space-8);
	}
	.pin {
		display: grid;
		justify-items: center;
		gap: var(--sv-space-21);
		text-align: center;
	}
	.pin p {
		margin: 0;
		font-size: var(--sv-text-sm);
	}
</style>
