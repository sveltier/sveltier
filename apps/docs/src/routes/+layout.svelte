<script lang="ts">
	// Fonts for all five theme packs. Fontsource declares @font-face rules only; the browser
	// downloads a file the first time a theme actually uses that family.
	import '@fontsource-variable/geist';
	import '@fontsource-variable/geist-mono';
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource-variable/instrument-sans';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import '@fontsource-variable/manrope';
	import '@fontsource-variable/jetbrains-mono';
	import '@fontsource-variable/cormorant-garamond';
	import '@fontsource-variable/jost';
	import '@fontsource/dm-mono/400.css';
	import '@fontsource/dm-mono/500.css';
	import '@fontsource-variable/bodoni-moda/opsz.css';
	import '@fontsource/titillium-web/400.css';
	import '@fontsource/titillium-web/600.css';
	import '@fontsource/titillium-web/700.css';
	import '../app.css';
	import { page } from '$app/state';
	import AppBar from '#lib/docs/AppBar.svelte';
	import Sidebar from '#lib/docs/Sidebar.svelte';
	import { THEMES, type PackId } from '#lib/site.js';
	import { AppLayout, Main, UIProvider } from '@sveltier/ui';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let pack = $state<PackId>('monolith');

	// Examples are whole apps shown in a frame, without the docs' own bar.
	const example = $derived(page.route.id?.startsWith('/(examples)') ?? false);
	const inDocs = $derived(page.route.id?.startsWith('/(docs)') ?? false);
</script>

<svelte:head>
	{#if !example && !page.error}
		<link rel="canonical" href={new URL(page.url.pathname, page.url.origin).href} />
	{/if}
</svelte:head>

<UIProvider themes={THEMES} light="{pack}-light" dark="{pack}-dark">
	{#if example}
		{@render children()}
	{:else}
		<!-- The site's frame is the library's own app layout, with its skip link to the content. -->
		<AppLayout class="docs-shell">
			<AppBar bind:pack />
			{#if inDocs}<Sidebar />{/if}
			<Main>{@render children()}</Main>
		</AppLayout>
	{/if}
</UIProvider>
