<script lang="ts">
	// The opening: what Sveltier is and where to start, beside a tilted glass window where an agent
	// builds a component, trips on a type error that lists the valid values, and fixes it.
	import { resolve } from '$app/paths';
	import { Button, Icon, ThemeProvider } from '@sveltier/ui';
	import { pageHref } from '#lib/docs/href.js';
	import AgentReplay from './AgentReplay.svelte';
	import './hero.css';

	const AGENTS = ['Claude Code', 'Cursor', 'Codex', 'Copilot'];

	const INSTALL = 'pnpm add @sveltier/ui';
	const ARROW = 'M8.6 7.4 10 6l6 6-6 6-1.4-1.4 4.6-4.6z';
	const COPY =
		'M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12z';
	const CHECK = 'M21 7 9 19l-5.5-5.5 1.41-1.41L9 16.17 19.59 5.59z';

	let copied = $state(false);

	async function copy() {
		try {
			await navigator.clipboard.writeText(INSTALL);
			copied = true;
			setTimeout(() => (copied = false), 1600);
		} catch {
			// Clipboard blocked; the command stays selectable.
		}
	}
</script>

<section class="hero" aria-labelledby="hero-title">
	<div class="hero__glow" aria-hidden="true"><i></i><i></i><i></i></div>
	<div class="hero__grid" aria-hidden="true"></div>
	<div class="hero__inner">
		<div class="hero__copy">
			<a
				class="hero__pill"
				href="https://github.com/sveltier/sveltier/blob/main/packages/sveltier/CHANGELOG.md"
				rel="external"
			>
				<span class="hero__pill-dot" aria-hidden="true"></span>
				<span>New in 0.1.6: motion that answers</span>
				<Icon path={ARROW} size="xs" />
			</a>
			<h1 id="hero-title">
				Your agent writes it.
				<span>Sveltier gets it right.</span>
			</h1>
			<p class="hero__lede">
				The Svelte 5 UI framework for coding agents. One typed vocabulary they cannot misuse, docs
				generated from the types they read, and errors that tell them the fix.
			</p>
			<div class="hero__actions">
				<Button href={resolve('getting-started/installation')} variant="flat" size="lg">
					Get started
					{#snippet append()}<Icon path={ARROW} />{/snippet}
				</Button>
				<Button
					href="https://github.com/sveltier/sveltier"
					rel="external"
					variant="outlined"
					color="neutral"
					size="lg"
				>
					GitHub
				</Button>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- pageHref() calls resolve() -->
				<a class="hero__text-link" href={pageHref('llms.txt')} data-sveltekit-reload
					>Read llms.txt</a
				>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</div>
			<div class="hero__install">
				<span class="hero__prompt" aria-hidden="true">$</span>
				<code>{INSTALL}</code>
				<button
					type="button"
					class="hero__copy-button"
					aria-label={copied ? 'Copied' : 'Copy the install command'}
					onclick={copy}
				>
					<Icon path={copied ? CHECK : COPY} size="xs" />
				</button>
			</div>
			<p class="hero__agents">
				<span>Works with</span>
				{#each AGENTS as agent (agent)}<kbd>{agent}</kbd>{/each}
			</p>
		</div>

		<div class="hero__stage">
			<div class="hero__window">
				<ThemeProvider theme="monolith-dark" class="hero__replay">
					<AgentReplay />
				</ThemeProvider>
			</div>
			<p class="hero__note">
				A scripted replay: no model runs in your browser. The preview is the real component
				rendering the code beside it.
			</p>
		</div>
	</div>
</section>
