<script lang="ts">
	// A transfer: a contact, an amount out of what is available, and a toast with an undo.
	import { AmountInput, Button, Select, useToast } from '@sveltier/ui';

	const BALANCE = 4280;
	const USD = { style: 'currency', currency: 'USD' } as const;
	const money = new Intl.NumberFormat('en-US', USD);
	const contacts = [
		{ value: 'ana', label: 'Ana Lima' },
		{ value: 'kofi', label: 'Kofi Mensah' },
		{ value: 'mei', label: 'Mei Chen' }
	];

	const toast = useToast();
	let to = $state<string | null>('ana');
	let amount = $state<number | null>(250);
	const total = $derived(amount ? money.format(amount) : '');

	function send(event: SubmitEvent) {
		event.preventDefault();
		if (!amount) return;
		const name = contacts.find((contact) => contact.value === to)?.label ?? 'them';
		toast.show(`${total} sent to ${name}`, {
			color: 'success',
			action: { label: 'Undo', onclick: () => toast.show('Payment cancelled') }
		});
	}
</script>

<form class="landing-form" onsubmit={send}>
	<Select label="To" name="to" options={contacts} bind:value={to} />
	<AmountInput
		label="Amount"
		name="amount"
		format={USD}
		step={10}
		min={10}
		max={BALANCE}
		hint="{money.format(BALANCE)} available"
		bind:value={amount}
	/>
	<Button type="submit" block disabled={!amount}>Send {total}</Button>
</form>
