<script lang="ts">
	// Theming, kept short: the replay's card in one theme pack at a time, and a button that gives
	// the whole site that pack. The card's code never changes.
	import { Button, SegmentedControl, ThemeProvider, useTheme } from '@sveltier/ui';
	import { PACKS, type PackId } from '../site.js';
	import Traffic from './examples/Traffic.svelte';

	// Captured here, under the root provider; inside the preview useTheme() would see the preview.
	const root = useTheme();
	const options = PACKS.map((item) => ({ value: item.id, label: item.name }));

	let pack = $state<PackId>('maison');
	const name = $derived(PACKS.find((item) => item.id === pack)?.name ?? pack);
</script>

<section class="landing-section" aria-labelledby="theming-title">
	<header class="landing-head" data-reveal>
		<p class="landing-kicker">Theming</p>
		<h2 id="theming-title">Change the look, keep the code</h2>
		<p>
			Sveltier ships with five theme packs. Switch the pack at the root, and every component changes
			its type, shape, colour and motion, while the code your agent wrote stays the same.
		</p>
	</header>
	<div class="landing-card landing-theming" data-reveal>
		<div class="landing-card__visual landing-theming__stage">
			<ThemeProvider theme="{pack}-light" withBackground class="landing-pack">
				<Traffic />
			</ThemeProvider>
		</div>
		<div class="landing-card__body landing-theming__controls">
			<h3>One card, five packs</h3>
			<p>
				Type, shape, colour and motion come from the pack. The card's code is the same in every one
				of them.
			</p>
			<div class="landing-scroll">
				<SegmentedControl {options} bind:value={pack} size="sm" aria-label="Theme pack" />
			</div>
			<Button variant="outlined" color="neutral" onclick={() => root.set(`${pack}-light`)}>
				Use {name} on this site
			</Button>
		</div>
	</div>
</section>
