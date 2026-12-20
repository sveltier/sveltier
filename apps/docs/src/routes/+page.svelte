<script lang="ts">
	import { asset } from '$app/paths';
	import { page } from '$app/state';
	import AgentReady from '#lib/landing/AgentReady.svelte';
	import Examples from '#lib/landing/Examples.svelte';
	import Logo from '#lib/brand/Logo.svelte';
	import Hero from '#lib/landing/Hero.svelte';
	import { reveal, spotlight } from '#lib/landing/reveal.js';
	import Stats from '#lib/landing/Stats.svelte';
	import { Button } from '@sveltier/ui';
	import '#lib/landing/landing.css';
	import { jsonLd, library } from '#lib/structured-data.js';

	const TITLE = 'Sveltier: the UI framework for AI coding agents, on Svelte 5';
	// Absolute, as link previews require; the origin comes from the prerender origin when deployed.
	const socialCard = $derived(new URL(asset('social-card.png'), page.url.href).href);
	const DESCRIPTION =
		'A Svelte 5 UI framework built for AI coding agents: one typed vocabulary, docs generated from the types, and errors that say how to fix them. Accessible, consistent and polished by default.';
</script>

<svelte:head>
	<title>{TITLE}</title>
	<meta name="description" content={DESCRIPTION} />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:type" content="website" />
	<meta property="og:image" content={socialCard} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={socialCard} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own JSON, with < escaped -->
	{@html jsonLd(library(DESCRIPTION))}
</svelte:head>

<div class="landing" {@attach reveal} {@attach spotlight}>
	<Hero />
	<div class="landing-wrap">
		<Stats />
	</div>
	<Examples />
	<div class="landing-wrap landing-body">
		<AgentReady />
		<section class="landing-join" aria-labelledby="join-title" data-reveal>
			<div class="landing-join__glow" aria-hidden="true"></div>
			<div class="hero__grid" aria-hidden="true"></div>
			<div class="landing-join__mark" aria-hidden="true"><Logo wordmark={false} /></div>
			<h2 id="join-title">Ship the interface your agent writes</h2>
			<p>
				Sveltier is built in the open. Tell us which components your agents reach for first, where
				they still get it wrong, and what would help them get it right.
			</p>
			<p class="landing-join__install"><span aria-hidden="true">$</span> pnpm add @sveltier/ui</p>
			<div class="hero__actions">
				<Button href="https://github.com/sveltier/sveltier" rel="external">Star on GitHub</Button>
				<Button
					href="https://github.com/sveltier/sveltier/discussions/71"
					rel="external"
					variant="outlined"
					color="neutral">Share feedback</Button
				>
			</div>
		</section>
		<footer class="docs-foot">
			Sveltier is MIT licensed.
			<a href="https://github.com/sveltier/sveltier" rel="external">Source on GitHub</a>
			<a href="https://github.com/sveltier/sveltier/discussions/71" rel="external">Share feedback</a
			>
		</footer>
	</div>
</div>
