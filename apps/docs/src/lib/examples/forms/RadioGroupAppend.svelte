<script>
	import { RadioGroup } from '@sveltier/ui';

	const DELIVERY = [
		{ value: 'standard', label: 'Standard', hint: '3 to 5 working days', price: '€6' },
		{ value: 'express', label: 'Express', hint: 'Next working day', price: '€14' },
		{ value: 'pickup', label: 'Pick up in store', price: 'Free' }
	];
	let delivery = $state('standard');
</script>

<!-- The price of each option lines up on the right, and is read out with its radio. -->
<RadioGroup label="Delivery" options={DELIVERY} bind:value={delivery}>
	{#snippet append(option)}
		{DELIVERY.find((d) => d.value === option.value)?.price}
	{/snippet}
</RadioGroup>
