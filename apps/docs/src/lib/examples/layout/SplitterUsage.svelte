<script>
	import { Splitter } from '@sveltier/ui';

	let width = $state(240);
</script>

<!-- The sidebar is as wide as the splitter says; the tasks take the rest of the row. -->
<div class="panes">
	<nav id="projects" aria-label="Projects" style:inline-size="{width}px">…</nav>
	<Splitter label="Projects" aria-controls="projects" min={180} max={420} bind:value={width} />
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
