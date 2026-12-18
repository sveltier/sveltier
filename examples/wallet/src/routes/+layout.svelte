<script lang="ts">
	// Aurora's fonts: Manrope for the interface, JetBrains Mono for figures.
	import '@fontsource-variable/manrope';
	import '@fontsource-variable/jetbrains-mono';
	import { mdiEye, mdiEyeOff } from '@mdi/js';
	import { page } from '$app/state';
	import {
		AppBar,
		AppLayout,
		BottomNavigation,
		Button,
		Icon,
		List,
		ListItem,
		Main,
		UIProvider
	} from '@sveltier/ui';
	import { aurora } from '@sveltier/ui/themes/aurora';
	import { PAGES } from '#lib/pages.js';
	import { setWallet, Wallet } from '#lib/wallet.svelte.js';

	let { children } = $props();

	const wallet = setWallet(new Wallet());

	// The page shown is current, along the bottom and across the bar alike.
	const items = $derived(
		PAGES.map((item) => ({
			...item,
			current:
				item.href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(item.href)
		}))
	);
</script>

{#snippet links()}
	<List nav>
		{#each items as item (item.href)}
			<ListItem title={item.label} href={item.href} active={item.current} />
		{/each}
	</List>
{/snippet}

<!-- Hiding the balance masks every Amount in the app at once, through the defaults. -->
<UIProvider themes={aurora} defaults={{ Amount: { masked: wallet.hidden } }}>
	<AppLayout>
		<AppBar title="Pocket" nav={links}>
			{#snippet actions()}
				<Button
					icon
					variant="text"
					color="neutral"
					aria-label="Hide amounts"
					aria-pressed={wallet.hidden}
					onclick={() => (wallet.hidden = !wallet.hidden)}
				>
					<Icon path={wallet.hidden ? mdiEyeOff : mdiEye} />
				</Button>
			{/snippet}
		</AppBar>
		<Main>
			<div class="column">{@render children()}</div>
		</Main>
		<!-- On a phone, the destinations along the bottom; from 960px up, in the bar. -->
		<BottomNavigation {items} />
	</AppLayout>
</UIProvider>

<style>
	/* A phone-wide column, centred on a wide screen. */
	.column {
		box-sizing: border-box;
		inline-size: 100%;
		max-inline-size: 36rem;
		margin-inline: auto;
		padding: var(--sv-space-21);
	}
</style>
