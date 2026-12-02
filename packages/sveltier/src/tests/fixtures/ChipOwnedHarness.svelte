<script lang="ts">
	// Status filters of which exactly one is on, whose state the app owns: a press asks for a
	// change through the binding's setter, and only the app's own value moves the chips.
	import Chip from '../../lib/components/Chip/Chip.svelte';
	import ThemeProvider from '../../lib/core/theme/ThemeProvider.svelte';
	import { monolith } from '../../lib/themes/monolith.js';

	const STATUSES = ['Waiting', 'Fired', 'All'];
	let status = $state('All');
	let reported = $state<string[]>([]);
</script>

<ThemeProvider themes={monolith} theme="monolith-light" storageKey={false}>
	{#each STATUSES as name (name)}
		<Chip
			bind:selected={
				() => status === name,
				(on) => {
					if (on) status = name;
				}
			}
			onchange={(on) => reported.push(`${name} ${on}`)}>{name}</Chip
		>
	{/each}
	<output data-testid="status">{status}</output>
	<output data-testid="reported">{reported.join(', ')}</output>
</ThemeProvider>
