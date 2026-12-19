<script lang="ts">
	import { Button, Card, SegmentedControl, Switch, useTheme, useToast } from '@sveltier/ui';
	import { getWallet } from '#lib/wallet.svelte.js';

	const wallet = getWallet();
	const theme = useTheme();
	const toast = useToast();

	const appearance = $derived([
		{ value: theme.light, label: 'Light' },
		{ value: theme.dark, label: 'Dark' },
		{ value: 'system', label: 'System' }
	]);
</script>

<svelte:head><title>Settings · Pocket</title></svelte:head>

<h1>Settings</h1>

<div class="stack">
	<Card title="Appearance" level={2}>
		<SegmentedControl
			aria-label="Appearance"
			options={appearance}
			bind:value={() => theme.choice, (choice) => theme.set(choice)}
		/>
	</Card>

	<Card title="Privacy" level={2}>
		<div class="rows">
			<Switch
				label="Hide amounts"
				hint="Masks every figure, for a screen someone else can see."
				bind:checked={wallet.hidden}
			/>
			<Switch
				label="Shuffle the PIN keys"
				hint="Puts the digits in a new order each time you enter your PIN."
				bind:checked={wallet.shufflePin}
			/>
		</div>
	</Card>

	<Card title="Notifications" level={2}>
		<div class="rows">
			<Switch label="Money in" bind:checked={wallet.notifyIncoming} />
			<Switch label="Card payments" bind:checked={wallet.notifyCard} />
		</div>
	</Card>

	<div>
		<Button
			variant="outlined"
			color="error"
			onclick={() => toast.show('Signing out is not part of this demo')}
		>
			Sign out
		</Button>
	</div>
</div>

<style>
	h1 {
		margin: 0 0 var(--sv-space-21);
		font-size: var(--sv-text-xl);
	}
	.stack {
		display: grid;
		gap: var(--sv-space-21);
	}
	.rows {
		display: grid;
		gap: var(--sv-space-13);
	}
</style>
