<script lang="ts">
	import { mdiChartBox, mdiHistory, mdiMagnify } from '@mdi/js';
	import { goto } from '$app/navigation';
	import { Button, CommandPalette, Icon, type CommandItem } from '@sveltier/ui';
	import { positions } from '#lib/market.js';
	import { PAGES } from '#lib/pages.js';

	// Commands carry the address they lead to: onselect receives them typed.
	type Command = CommandItem & { href: string };

	const ICONS: Record<string, string> = { '/': mdiChartBox, '/activity': mdiHistory };

	const commands: Command[] = [
		...PAGES.map((p) => ({ label: p.title, group: 'Pages', icon: ICONS[p.href], href: p.href })),
		// A position opens its detail on the overview.
		...positions.map((p) => ({
			label: p.symbol,
			description: p.name,
			group: 'Positions',
			href: `/?position=${p.symbol}`
		}))
	];
</script>

<!-- Ctrl+K (⌘K on a Mac) opens it from anywhere, as does the button. -->
<CommandPalette label="Search" items={commands} onselect={(command) => goto(command.href)}>
	{#snippet trigger(attributes)}
		<Button {...attributes} variant="tonal" color="neutral">
			{#snippet prepend()}<Icon path={mdiMagnify} />{/snippet}
			Search <kbd class="keys">Ctrl K</kbd>
		</Button>
	{/snippet}
</CommandPalette>

<style>
	/* The shortcut is for a keyboard: a phone shows the word alone. */
	@media (width < 600px) {
		.keys {
			display: none;
		}
	}
</style>
