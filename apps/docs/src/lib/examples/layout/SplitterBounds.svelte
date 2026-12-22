<script>
	import { Splitter } from '@sveltier/ui';

	let width = $state(240);
	// The width of the row, once it is on the page.
	let row = $state(0);
	// The tasks keep at least 320px, and the sidebar never passes 420px.
	const max = $derived(row ? Math.min(420, row - 320) : 420);
</script>

<!-- When the window narrows, max falls, and a wider sidebar comes back to it. -->
<div class="panes" bind:clientWidth={row}>
	<nav id="projects" aria-label="Projects" style:inline-size="{width}px">…</nav>
	<Splitter label="Projects" aria-controls="projects" min={180} {max} bind:value={width} />
	<section aria-label="Tasks">…</section>
</div>

<style>
	.panes {
		display: flex;
		block-size: 100%;
	}

	nav {
		flex: none;
		overflow: auto;
	}

	section {
		flex: 1;
		min-inline-size: 0;
		overflow: auto;
	}
</style>
