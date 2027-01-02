<script lang="ts">
	// A Dialog whose trigger goes away while it is open, as a toolbar button the dialog replaces
	// does. The dialog stays, so showModal() must still be called only once.
	import Button from '../../lib/components/Button/Button.svelte';
	import Dialog from '../../lib/components/Dialog/Dialog.svelte';

	let open = $state(false);
	let showTrigger = $state(true);
</script>

<Dialog title="Rename the account" bind:open>
	{#snippet trigger(attributes)}
		{#if showTrigger}<Button {...attributes}>Rename</Button>{/if}
	{/snippet}
	<button type="button" onclick={() => (showTrigger = false)}>Hide the trigger</button>
</Dialog>
<span data-testid="open">{open}</span>
