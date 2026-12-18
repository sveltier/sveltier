<script lang="ts">
	// The workbench: whole app screens built from the components, live. The controls restyle the
	// running app in place (theme pack, light or dark, density) without touching its code, and hand
	// the visitor a prompt for their own agent.
	import { mdiCheck, mdiContentCopy } from '@mdi/js';
	import {
		Button,
		DefaultsProvider,
		Icon,
		SegmentedControl,
		Tabs,
		ThemeProvider,
		useTheme,
		type Density
	} from '@sveltier/ui';
	import { onMount } from 'svelte';
	import { pageHref } from '#lib/docs/href.js';
	import { PACKS, type Mode, type PackId } from '../site.js';
	import Dashboard from './apps/Dashboard.svelte';
	import Inbox from './apps/Inbox.svelte';
	import Settings from './apps/Settings.svelte';
	import Tasks from './apps/Tasks.svelte';
	import { agentPrompt } from './prompt.js';
	import './apps/apps.css';

	const TABS = [
		{ value: 'dashboard', label: 'Dashboard' },
		{ value: 'inbox', label: 'Inbox' },
		{ value: 'tasks', label: 'Tasks' },
		{ value: 'settings', label: 'Settings' }
	] as const;
	const PACK_OPTIONS = PACKS.map((item) => ({ value: item.id, label: item.name }));
	const MODES: Array<{ value: Mode; label: string }> = [
		{ value: 'dark', label: 'Dark' },
		{ value: 'light', label: 'Light' }
	];
	const DENSITY_OPTIONS: Array<{ value: Density; label: string }> = [
		{ value: 'compact', label: 'Compact' },
		{ value: 'default', label: 'Default' },
		{ value: 'comfortable', label: 'Roomy' }
	];

	// Captured here, under the root provider; inside the preview useTheme() would see the preview.
	const root = useTheme();

	let tab = $state<(typeof TABS)[number]['value']>('dashboard');
	let pack = $state<PackId>('monolith');
	let mode = $state<Mode>('dark');
	let density = $state<Density>('default');
	let docsUrl = $state(pageHref('llms-full.txt'));
	let copied = $state(false);

	const name = $derived(PACKS.find((item) => item.id === pack)?.name ?? pack);

	onMount(() => {
		docsUrl = new URL(pageHref('llms-full.txt'), location.href).href;
	});

	async function copy() {
		try {
			await navigator.clipboard.writeText(agentPrompt(docsUrl));
			copied = true;
			setTimeout(() => (copied = false), 1600);
		} catch {
			// Clipboard blocked; nothing to undo.
		}
	}
</script>

<section class="examples" aria-labelledby="examples-title">
	<header class="landing-head examples__head">
		<p class="landing-kicker">Live, on this page</p>
		<h2 id="examples-title">Real screens, restyled as you watch</h2>
		<p>
			Every screen below is built from Sveltier components and runs here. Change the theme pack, the
			mode or the density: the app restyles in place, its code stays the same.
		</p>
	</header>

	<div class="examples__bench">
		<div class="examples__controls">
			<div class="examples__control">
				<span aria-hidden="true">Theme pack</span>
				<SegmentedControl
					options={PACK_OPTIONS}
					bind:value={pack}
					size="sm"
					aria-label="App theme pack"
				/>
			</div>
			<div class="examples__control-row">
				<div class="examples__control">
					<span aria-hidden="true">Mode</span>
					<SegmentedControl options={MODES} bind:value={mode} size="sm" aria-label="App mode" />
				</div>
				<div class="examples__control">
					<span aria-hidden="true">Density</span>
					<SegmentedControl
						options={DENSITY_OPTIONS}
						bind:value={density}
						size="sm"
						aria-label="App density"
					/>
				</div>
			</div>
			<div class="examples__control-row examples__control-row--end">
				<Button
					size="sm"
					variant="text"
					color="neutral"
					onclick={() => root.set(`${pack}-${mode}`)}
				>
					Use {name} on this site
				</Button>
				<Button size="sm" variant="outlined" color="neutral" onclick={copy}>
					{#snippet prepend()}<Icon path={copied ? mdiCheck : mdiContentCopy} />{/snippet}
					{copied ? 'Copied' : 'Copy a prompt for your agent'}
				</Button>
			</div>
		</div>

		<Tabs items={TABS} bind:value={tab} mark="background" aria-label="Example apps">
			{#snippet panel(item)}
				<ThemeProvider theme="{pack}-{mode}" withBackground class="examples__frame">
					<DefaultsProvider defaults={{ global: { density } }}>
						{#if item.value === 'dashboard'}
							<Dashboard />
						{:else if item.value === 'inbox'}
							<Inbox />
						{:else if item.value === 'tasks'}
							<Tasks />
						{:else}
							<Settings />
						{/if}
					</DefaultsProvider>
				</ThemeProvider>
			{/snippet}
		</Tabs>
	</div>
</section>
