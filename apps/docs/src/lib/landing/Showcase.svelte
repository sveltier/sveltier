<script lang="ts">
	// Real components on the page, not pictures of them: each card is live and themed by the
	// site's theme, with the components it is made of linked under it.
	import { Calendar } from '@sveltier/ui';
	import Settings from './showcase/Settings.svelte';
	import Toolbar from './showcase/Toolbar.svelte';
	import Transfer from './showcase/Transfer.svelte';
	import Watchlist from './showcase/Watchlist.svelte';
	import Tags from './Tags.svelte';

	let day = $state<string | null>(null);
</script>

<section class="landing-section" aria-labelledby="showcase-title">
	<header class="landing-head">
		<p class="landing-kicker">Live on this page</p>
		<h2 id="showcase-title">A complete kit, and every piece of it works</h2>
		<p>
			These are the components, not screenshots of them. Send a payment, watch the prices tick,
			sweep across the toolbar, press <kbd class="landing-kbd">Ctrl K</kbd>. Change the theme in the
			bar above and all of it follows.
		</p>
	</header>

	<div class="landing-bento">
		<article class="landing-card landing-span-5">
			<div class="landing-card__visual"><Transfer /></div>
			<div class="landing-card__body">
				<h3>Forms that check themselves</h3>
				<p>
					Labels, hints, rules and errors in one place, and a toast with an undo when it is done.
				</p>
				<Tags
					items={[
						['Select', 'forms/select'],
						['AmountInput', 'finance/amount-input'],
						['Button', 'components/button'],
						['Toast', 'overlays/toast']
					]}
				/>
			</div>
		</article>

		<article class="landing-card landing-span-7">
			<div class="landing-card__visual landing-card__visual--flush"><Watchlist /></div>
			<div class="landing-card__body">
				<h3>Live data that stays readable</h3>
				<p>
					Tabular figures that never jump, a flash the way a price moved, and a sort that holds
					while rows are replaced.
				</p>
				<Tags
					items={[
						['Table', 'components/table'],
						['Amount', 'finance/amount'],
						['Delta', 'finance/delta']
					]}
				/>
			</div>
		</article>

		<article class="landing-card landing-span-4">
			<div class="landing-card__visual">
				<Calendar aria-label="Payment day" bind:value={day} />
			</div>
			<div class="landing-card__body">
				<h3>Dates, by the keyboard too</h3>
				<p>A grid that arrows, pages and jumps the way the platform's own pickers do.</p>
				<Tags items={[['Calendar', 'forms/calendar']]} />
			</div>
		</article>

		<article class="landing-card landing-span-4">
			<div class="landing-card__visual"><Settings /></div>
			<div class="landing-card__body">
				<h3>Settings in a few lines</h3>
				<p>Switches and sliders that read out their values and label themselves.</p>
				<Tags
					items={[
						['Switch', 'forms/switch'],
						['Slider', 'forms/slider']
					]}
				/>
			</div>
		</article>

		<article class="landing-card landing-span-4">
			<div class="landing-card__visual"><Toolbar /></div>
			<div class="landing-card__body">
				<h3>Overlays that get out of the way</h3>
				<p>Tooltips that show at once as you sweep, filters that check, a palette on a key.</p>
				<Tags
					items={[
						['Tooltip', 'overlays/tooltip'],
						['Chip', 'components/chip'],
						['CommandPalette', 'overlays/command-palette']
					]}
				/>
			</div>
		</article>
	</div>
</section>
