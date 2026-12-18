<script lang="ts">
	// The components a landing card is made of, each linked to its docs page.
	import { pageHref } from '#lib/docs/href.js';

	let { items }: { items: ReadonlyArray<readonly [label: string, path: string]> } = $props();
</script>

<ul class="landing-tags" aria-label="Made with">
	{#each items as [label, path] (path)}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- pageHref() calls resolve() -->
		<li><a href={pageHref(path)}>{label}</a></li>
	{/each}
</ul>
