<script lang="ts">
	// A palette without a trigger, opened by code from a key on another field, beside its
	// shortcut. Shows why it closed. See issue #135.
	import { CommandPalette } from '../../lib/index.js';

	let open = $state(false);
	let reason = $state('');
</script>

<input aria-label="Notes" />
<input aria-label="Other" onkeydown={(event) => event.key === 'F2' && (open = true)} />
<CommandPalette
	label="Go to"
	items={[{ label: 'One' }]}
	bind:open
	onclose={(why) => (reason = why)}
/>
<p data-testid="reason">{reason}</p>
