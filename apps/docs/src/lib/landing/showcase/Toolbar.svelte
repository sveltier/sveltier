<script lang="ts">
	// Actions with tooltips (sweep across them: after the first, each shows at once), filter
	// chips, and a command palette on Ctrl K.
	import {
		Button,
		Chip,
		CommandPalette,
		Icon,
		Tooltip,
		useToast,
		type CommandItem
	} from '@sveltier/ui';
	import {
		mdiContentCopy,
		mdiMagnify,
		mdiShareVariantOutline,
		mdiSnowflake,
		mdiTrayArrowDown
	} from '@mdi/js';

	const ACTIONS = [
		{ label: 'Copy IBAN', path: mdiContentCopy },
		{ label: 'Download statement', path: mdiTrayArrowDown },
		{ label: 'Share details', path: mdiShareVariantOutline },
		{ label: 'Freeze card', path: mdiSnowflake }
	];
	const commands: CommandItem[] = [
		{ label: 'Send money', group: 'Actions', keywords: ['transfer', 'pay'] },
		{ label: 'Freeze card', group: 'Actions', keywords: ['block', 'lock'] },
		{ label: 'Statements', group: 'Pages', keywords: ['pdf', 'download'] },
		{ label: 'Card settings', group: 'Pages', keywords: ['limit', 'alerts'] }
	];

	const toast = useToast();
	let card = $state(true);
	let transfer = $state(false);
	let crypto = $state(false);
</script>

<div class="landing-toolbar" role="group" aria-label="Account actions">
	{#each ACTIONS as action (action.label)}
		<Tooltip text={action.label}>
			{#snippet trigger(attributes)}
				<Button
					{...attributes}
					icon
					variant="text"
					color="neutral"
					aria-label={action.label}
					onclick={() => toast.show(`${action.label}: done`)}><Icon path={action.path} /></Button
				>
			{/snippet}
		</Tooltip>
	{/each}
</div>
<div class="landing-chips" role="group" aria-label="Payment types">
	<Chip bind:selected={card}>Card</Chip>
	<Chip bind:selected={transfer}>Transfer</Chip>
	<Chip bind:selected={crypto}>Crypto</Chip>
</div>
<CommandPalette
	label="Search"
	items={commands}
	onselect={(command) => toast.show(`Opened ${command.label}`)}
>
	{#snippet trigger(attributes)}
		<Button {...attributes} variant="outlined" color="neutral" block>
			{#snippet prepend()}<Icon path={mdiMagnify} />{/snippet}
			<span class="landing-search">Search payments</span>
			{#snippet append()}<kbd class="landing-kbd">Ctrl K</kbd>{/snippet}
		</Button>
	{/snippet}
</CommandPalette>
