<script lang="ts">
	import { mdiThemeLightDark } from '@mdi/js';
	import { Button, Icon, Menu, useTheme, type MenuItem } from '@sveltier/ui';

	// useTheme() reads the UIProvider above, so it lives in a component inside it.
	const theme = useTheme();

	const items: MenuItem[] = $derived([
		{ heading: 'Appearance' },
		{ label: 'Light', value: theme.light, radio: true, checked: theme.choice === theme.light },
		{ label: 'Dark', value: theme.dark, radio: true, checked: theme.choice === theme.dark },
		{ label: 'System', value: 'system', radio: true, checked: theme.choice === 'system' }
	]);
</script>

<Menu {items} onselect={(item) => item.value && theme.set(item.value)}>
	{#snippet trigger(attributes)}
		<Button {...attributes} icon variant="text" color="neutral" aria-label="Appearance">
			<Icon path={mdiThemeLightDark} />
		</Button>
	{/snippet}
</Menu>
