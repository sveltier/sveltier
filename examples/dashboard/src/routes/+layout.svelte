<script lang="ts">
	// Monolith's fonts: Geist for the interface, Geist Mono for figures.
	import '@fontsource-variable/geist';
	import '@fontsource-variable/geist-mono';
	import { mdiChartBox, mdiHistory } from '@mdi/js';
	import { page } from '$app/state';
	import {
		AppBar,
		AppLayout,
		Icon,
		List,
		ListItem,
		Main,
		NavigationDrawer,
		UIProvider
	} from '@sveltier/ui';
	// One theme pack, light and dark. To offer more, spread them in: { ...monolith, ...maison }.
	import { monolith } from '@sveltier/ui/themes/monolith';
	import ModeMenu from './ModeMenu.svelte';
	import Search from './Search.svelte';
	import { PAGES } from '#lib/pages.js';

	let { children } = $props();

	const ICONS: Record<string, string> = { '/': mdiChartBox, '/activity': mdiHistory };
</script>

<UIProvider themes={monolith}>
	<AppLayout>
		<AppBar title="Desk">
			<Search />
			{#snippet actions()}<ModeMenu />{/snippet}
		</AppBar>
		<NavigationDrawer>
			<List nav>
				{#each PAGES as item (item.href)}
					<ListItem title={item.title} href={item.href} active={page.url.pathname === item.href}>
						{#snippet prepend()}<Icon path={ICONS[item.href]} />{/snippet}
					</ListItem>
				{/each}
			</List>
		</NavigationDrawer>
		<Main>{@render children()}</Main>
	</AppLayout>
</UIProvider>
