<script>
	import { Splitter } from '@sveltier/ui';

	let height = $state(144);
</script>

<!-- The activity log is under its splitter, so the splitter is reversed: up makes the log taller. -->
<div class="panes">
	<section aria-label="Tasks">…</section>
	<Splitter
		label="Activity"
		aria-controls="activity"
		orientation="horizontal"
		reverse
		min={89}
		max={320}
		bind:value={height}
	/>
	<section id="activity" aria-label="Activity" style:block-size="{height}px">…</section>
</div>

<style>
	.panes {
		display: flex;
		flex-direction: column;
		block-size: 100%;
	}

	section {
		flex: 1;
		min-block-size: 0;
		overflow: auto;
	}

	#activity {
		flex: none;
	}
</style>
