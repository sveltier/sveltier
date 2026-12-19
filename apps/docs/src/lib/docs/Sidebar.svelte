<script lang="ts">
	import { page } from '$app/state';
	import { List, ListItem, NavigationDrawer } from '@sveltier/ui';
	import { pageHref } from './href.js';
	import { NAV, toNavPath } from './nav.js';

	const current = $derived(toNavPath(page.url.pathname));
</script>

<!--
	The library's drawer: beside the content from 960px up, and below that a modal drawer the app
	bar's menu button opens, which closes on Escape, a press beside it or a link followed.
-->
<NavigationDrawer aria-label="Documentation" class="docs-sidebar">
	{#each NAV as group (group.title)}
		<div class="docs-sidebar__group">
			<h2 class="docs-sidebar__title">{group.title}</h2>
			<List nav density="dense">
				{#each group.items as item (item.path)}
					<ListItem title={item.title} href={pageHref(item.path)} active={current === item.path} />
				{/each}
			</List>
		</div>
	{/each}
</NavigationDrawer>
