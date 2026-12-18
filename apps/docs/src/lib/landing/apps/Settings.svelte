<script lang="ts">
	// Workspace settings: a section list beside one card at a time, a form that saves with a toast, and a
	// confirmation before anything that cannot be undone.
	import {
		Button,
		Card,
		Dialog,
		SegmentedControl,
		List,
		ListItem,
		Select,
		Slider,
		Switch,
		TextField,
		useToast
	} from '@sveltier/ui';

	const SECTIONS = [
		{ value: 'profile', label: 'Profile' },
		{ value: 'notifications', label: 'Notifications' },
		{ value: 'appearance', label: 'Appearance' },
		{ value: 'danger', label: 'Delete workspace' }
	] as const;
	type Section = (typeof SECTIONS)[number]['value'];
	const LANGUAGES = [
		{ value: 'en', label: 'English' },
		{ value: 'es', label: 'Español' },
		{ value: 'ja', label: '日本語' }
	];
	const MODES = [
		{ value: 'system', label: 'System' },
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' }
	];

	const toast = useToast();
	let section = $state<Section>('profile');
	let name = $state('Ana Lima');
	let email = $state('ana@example.com');
	let language = $state<string | null>('en');
	let mentions = $state(true);
	let weekly = $state(false);
	let releases = $state(true);
	let mode = $state('system');
	let compact = $state(false);
	let size = $state(16);

	function save(event: SubmitEvent) {
		event.preventDefault();
		toast.show('Profile saved', { color: 'success' });
	}
</script>

<div class="app">
	<header class="app-head">
		<div>
			<h3 class="app-title">Settings</h3>
			<p class="app-sub">Your profile, alerts and workspace</p>
		</div>
	</header>

	<div class="app-settings">
		<nav aria-label="Settings">
			<List nav density="compact">
				{#each SECTIONS as item (item.value)}
					<ListItem
						title={item.label}
						active={section === item.value}
						onclick={() => (section = item.value)}
					/>
				{/each}
			</List>
		</nav>

		{#if section === 'profile'}
			<Card title="Profile" subtitle="How teammates see you" level={4}>
				<form class="app-form app-form--wide" onsubmit={save}>
					<TextField label="Name" name="name" autocomplete="name" required bind:value={name} />
					<TextField
						label="Email"
						name="email"
						type="email"
						autocomplete="email"
						hint="Notifications go to this address"
						required
						bind:value={email}
					/>
					<Select label="Language" name="language" options={LANGUAGES} bind:value={language} />
					<div><Button type="submit">Save profile</Button></div>
				</form>
			</Card>
		{:else if section === 'notifications'}
			<Card title="Notifications" subtitle="What we tell you, and when" level={4}>
				<div class="app-form app-form--wide">
					<Switch label="Mentions" hint="When someone mentions you" bind:checked={mentions} />
					<Switch label="Weekly summary" hint="Every Monday morning" bind:checked={weekly} />
					<Switch
						label="Product updates"
						hint="New features, once a month"
						bind:checked={releases}
					/>
				</div>
			</Card>
		{:else if section === 'appearance'}
			<Card title="Appearance" subtitle="Only on this device" level={4}>
				<div class="app-form app-form--wide">
					<SegmentedControl options={MODES} bind:value={mode} aria-label="Colour mode" />
					<Switch label="Compact lists" hint="Fit more rows on the screen" bind:checked={compact} />
					<Slider
						label="Text size"
						name="size"
						min={12}
						max={20}
						step={1}
						format={(value) => `${value}px`}
						bind:value={size}
					/>
				</div>
			</Card>
		{:else}
			<Card title="Delete workspace" subtitle="This cannot be undone" level={4}>
				<p class="app-sub">
					Every project, task and file in Acme is removed for everyone. Export what you want to keep
					first.
				</p>
				{#snippet actions()}
					<Dialog title="Delete this workspace?" size="sm">
						{#snippet trigger(attributes)}
							<Button {...attributes} color="error" variant="tonal">Delete workspace</Button>
						{/snippet}
						Five projects and 47 open tasks go with it. This cannot be undone.
						{#snippet actions({ close })}
							<Button variant="text" onclick={close}>Keep it</Button>
							<Button
								color="error"
								onclick={() => {
									close();
									toast.show('Nothing was deleted: this is a demo');
								}}>Delete</Button
							>
						{/snippet}
					</Dialog>
				{/snippet}
			</Card>
		{/if}
	</div>
</div>
