<script lang="ts">
	// The page's centrepiece: whole app screens built from the components, live, and the agent
	// replay that builds one. Each screen follows the site's theme; the replay stays dark.
	import { Tabs, ThemeProvider } from '@sveltier/ui';
	import AgentReplay from './AgentReplay.svelte';
	import Dashboard from './apps/Dashboard.svelte';
	import Tasks from './apps/Tasks.svelte';
	import Settings from './apps/Settings.svelte';
	import './apps/apps.css';

	const TABS = [
		{ value: 'dashboard', label: 'Dashboard' },
		{ value: 'tasks', label: 'Tasks' },
		{ value: 'settings', label: 'Settings' },
		{ value: 'agent', label: 'Agent session' }
	] as const;

	let tab = $state<(typeof TABS)[number]['value']>('dashboard');
</script>

<section class="examples" aria-label="Examples">
	<Tabs items={TABS} bind:value={tab} mark="background" aria-label="Example apps">
		{#snippet panel(item)}
			<div class="examples__frame" class:examples__frame--agent={item.value === 'agent'}>
				{#if item.value === 'dashboard'}
					<Dashboard />
				{:else if item.value === 'tasks'}
					<Tasks />
				{:else if item.value === 'settings'}
					<Settings />
				{:else}
					<ThemeProvider theme="monolith-dark" class="examples__agent">
						<AgentReplay />
						<p class="examples__note">
							A scripted replay: no model runs in your browser. The preview is the real component
							rendering the code beside it.
						</p>
					</ThemeProvider>
				{/if}
			</div>
		{/snippet}
	</Tabs>
</section>
