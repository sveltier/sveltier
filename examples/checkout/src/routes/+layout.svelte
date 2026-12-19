<script lang="ts">
	// Maison's fonts: Cormorant Garamond for titles, Jost for the interface, DM Mono for figures.
	import '@fontsource-variable/cormorant-garamond';
	import '@fontsource-variable/jost';
	import '@fontsource/dm-mono/400.css';
	import '@fontsource/dm-mono/500.css';
	import { mdiLockOutline } from '@mdi/js';
	import { AppBar, AppLayout, Icon, Main, UIProvider } from '@sveltier/ui';
	import { maison } from '@sveltier/ui/themes/maison';
	import { Order, setOrder } from '#lib/order.svelte.js';

	let { children } = $props();

	setOrder(new Order());
</script>

<UIProvider themes={maison}>
	<AppLayout>
		<AppBar title="Atelier Nord">
			{#snippet actions()}
				<span class="secure"><Icon path={mdiLockOutline} size="sm" /> Secure checkout</span>
			{/snippet}
		</AppBar>
		<Main>{@render children()}</Main>
	</AppLayout>
</UIProvider>

<style>
	.secure {
		display: inline-flex;
		align-items: center;
		gap: var(--sv-space-5);
		padding-inline-end: var(--sv-space-13);
		color: var(--sv-color-text-muted);
		font-size: var(--sv-text-sm);
	}
</style>
