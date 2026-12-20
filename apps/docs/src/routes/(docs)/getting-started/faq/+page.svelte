<script lang="ts">
	import Code from '#lib/docs/Code.svelte';
	import DocPage from '#lib/docs/DocPage.svelte';
	import { FAQ } from '#lib/docs/faq.js';
	import { pageHref } from '#lib/docs/href.js';
	import { faq, jsonLd } from '#lib/structured-data.js';
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own JSON, with < escaped -->
	{@html jsonLd(faq(FAQ))}
</svelte:head>

<DocPage
	title="FAQ"
	lede="Short answers to what people ask about Sveltier: what it is, how to install it, how it works with coding agents, and how stable it is."
>
	{#each FAQ as entry (entry.id)}
		<h2 id={entry.id}>{entry.question}</h2>
		<p>{entry.answer}</p>
		{#if entry.example}
			<Code title={entry.example.title} lang="svelte" code={entry.example.code} />
		{/if}
		{#if entry.more}
			<p>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- pageHref() calls resolve() -->
				See <a href={pageHref(entry.more.path)}>{entry.more.label}</a>.
			</p>
		{/if}
	{/each}
</DocPage>
