<script lang="ts">
	// A workspace in three panes: projects beside their tasks, over an activity log. The line
	// after the projects sizes them; the line over the log is reversed and sizes the log.
	import { List, ListItem, Splitter } from '@sveltier/ui';

	const PROJECTS = [
		{ name: 'Website', open: 8 },
		{ name: 'Mobile app', open: 5 },
		{ name: 'Onboarding', open: 3 },
		{ name: 'Billing', open: 2 }
	];
	const TASKS = ['Review the pricing page', 'Write the launch post', 'Fix the sign-in redirect'];
	const ACTIVITY = [
		'Mai moved “Review the pricing page” to Doing',
		'Jonas closed “Update the footer links”',
		'Priya commented on “Write the launch post”'
	];

	let width = $state(208);
	let height = $state(89);
	// The width of the row, once it is on the page: the tasks keep at least 144px of it.
	let row = $state(0);
	const max = $derived(row ? Math.min(320, row - 144) : 320);
</script>

<div class="docs-demo">
	<div class="panes" bind:clientWidth={row}>
		<!-- Nothing inside can take focus, so the pane does, for keyboard scrolling (WCAG 2.1.1). -->
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<nav
			id="splitter-demo-projects"
			aria-label="Projects"
			tabindex="0"
			style:inline-size="{width}px"
		>
			<List density="compact">
				{#each PROJECTS as project (project.name)}
					<ListItem title={project.name}>
						{#snippet append()}{project.open}{/snippet}
					</ListItem>
				{/each}
			</List>
		</nav>
		<Splitter
			label="Projects"
			aria-controls="splitter-demo-projects"
			min={144}
			{max}
			bind:value={width}
		/>
		<div class="stack">
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<section aria-label="Tasks" tabindex="0">
				<p class="sizes">Projects {width}px wide · Activity {height}px tall</p>
				<ul>
					{#each TASKS as task (task)}<li>{task}</li>{/each}
				</ul>
			</section>
			<Splitter
				label="Activity"
				aria-controls="splitter-demo-activity"
				orientation="horizontal"
				reverse
				min={55}
				max={144}
				bind:value={height}
			/>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<section
				id="splitter-demo-activity"
				aria-label="Activity"
				tabindex="0"
				style:block-size="{height}px"
			>
				<ul class="log">
					{#each ACTIVITY as entry (entry)}<li>{entry}</li>{/each}
				</ul>
			</section>
		</div>
	</div>
</div>

<style>
	.panes {
		display: flex;
		block-size: 21rem;
		overflow: hidden;
		border: var(--sv-hairline) solid var(--sv-color-border);
		border-radius: var(--sv-radius-lg);
		background-color: var(--sv-color-surface);
		font-size: var(--sv-text-sm);
	}

	nav {
		flex: none;
		overflow: auto;
	}

	/* The ring of a focused pane, inside it: the frame and the other panes would clip one outside. */
	nav:focus-visible,
	section:focus-visible {
		outline-offset: calc(var(--sv-focus-width) * -1);
	}

	.stack {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-inline-size: 0;
	}

	section {
		flex: 1;
		min-block-size: 0;
		padding: var(--sv-space-13);
		overflow: auto;
	}

	#splitter-demo-activity {
		flex: none;
		background-color: var(--sv-color-background);
	}

	ul {
		display: grid;
		gap: var(--sv-space-8);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.sizes,
	.log {
		margin: 0;
		color: var(--sv-color-text-muted);
		font-variant-numeric: tabular-nums;
	}

	.sizes {
		padding-block-end: var(--sv-space-13);
	}
</style>
