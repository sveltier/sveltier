<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { AppBar, List, ListItem, SegmentedControl, Select, useTheme } from '@sveltier/ui';
	import Logo from '../brand/Logo.svelte';
	import { PACKS, THEMES, parseChoice, type Mode, type PackId } from '../site.js';

	/** Pack used while the mode is "system" (explicit choices carry their own pack). */
	let { pack = $bindable() }: { pack: PackId } = $props();

	const theme = useTheme();
	const parsed = $derived(parseChoice(theme.choice));
	const activePack = $derived(parsed.pack ?? pack);

	function setMode(mode: Mode | 'system') {
		theme.set(mode === 'system' ? 'system' : `${activePack}-${mode}`);
	}

	function setPack(next: PackId) {
		pack = next;
		if (parsed.mode !== 'system') theme.set(`${next}-${parsed.mode}`);
	}
</script>

<!-- A pack's name after its paper and ink, in the mode shown, so the list previews each pack. -->
{#snippet packOption(id: PackId, name: string)}
	{@const colors = THEMES[`${id}-${theme.isDark ? 'dark' : 'light'}`]?.colors}
	<span class="docs-pack-option">
		<span
			class="docs-pack-swatch"
			style:--paper={colors?.background}
			style:--ink={colors?.primary}
			aria-hidden="true"
		></span>
		{name}
	</span>
{/snippet}

<!-- The library's own app bar: below the drawer's breakpoint it shows the menu button. -->
<AppBar class="docs-bar">
	{#snippet prepend()}
		<a class="docs-brand" href={resolve('/')}>
			<Logo />
			<span class="docs-visually-hidden">Sveltier</span>
		</a>
	{/snippet}
	{#snippet nav()}
		<List nav>
			<ListItem
				title="Docs"
				href={resolve('getting-started/installation')}
				active={page.url.pathname.includes('getting-started')}
			/>
			<ListItem
				title="Themes"
				href={resolve('theme-packs')}
				active={page.url.pathname.includes('theme-packs')}
			/>
			<ListItem title="GitHub" href="https://github.com/sveltier/sveltier" rel="external" />
		</List>
	{/snippet}
	{#snippet actions()}
		<div class="docs-bar__controls">
			<Select
				aria-label="Theme"
				size="sm"
				class="docs-bar__theme"
				options={PACKS.map((option) => ({ value: option.id, label: option.name }))}
				value={activePack}
				onchange={setPack}
			>
				{#snippet option(item)}
					{@render packOption(item.value, item.label)}
				{/snippet}
				{#snippet selection(item)}
					{@render packOption(item.value, item.label)}
				{/snippet}
			</Select>
			<SegmentedControl
				aria-label="Mode"
				size="sm"
				value={parsed.mode}
				onchange={setMode}
				options={[
					{ value: 'system', label: 'Auto' },
					{ value: 'light', label: 'Light' },
					{ value: 'dark', label: 'Dark' }
				]}
			/>
		</div>
	{/snippet}
</AppBar>
