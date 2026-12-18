<script lang="ts">
	// Card settings: two switches and a slider with its value read out.
	import { Slider, Switch } from '@sveltier/ui';

	let alerts = $state(true);
	let online = $state(false);
	let limit = $state(1500);
	const money = new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		maximumFractionDigits: 0
	});
</script>

<div class="landing-form">
	<Switch label="Payment alerts" hint="Money in and out, as it happens" bind:checked={alerts} />
	<Switch label="Online payments" bind:checked={online} />
	<Slider
		label="Daily limit"
		name="limit"
		min={0}
		max={5000}
		step={250}
		format={(value) => money.format(value)}
		bind:value={limit}
	/>
</div>
