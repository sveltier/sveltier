<script lang="ts">
	import { resolve } from '$app/paths';
	import DocPage from '#lib/docs/DocPage.svelte';

	// Measured on @sveltier/ui 0.1.7, December 2026: 20 tasks, one agent run per task and setup.
	const ROWS = [
		{ label: 'Lines of code it wrote, all 20 tasks', svelte: '2,514', sveltier: '1,110' },
		{ label: 'Lines of CSS per task (median)', svelte: '47.5', sveltier: '10' },
		{ label: 'Tasks with colours written as literals', svelte: '20 of 20', sveltier: '0 of 20' },
		{
			label: 'Tasks that follow the system into dark mode',
			svelte: '0 of 20',
			sveltier: '20 of 20'
		},
		{
			label: 'aria-* and role attributes written per task (median)',
			svelte: '5.5',
			sveltier: '0.5'
		}
	];

	const TASKS = [
		'a sign-up form',
		'an order ticket',
		'a settings page',
		'a positions table',
		'a confirm dialog',
		'a toast with undo',
		'tabs',
		'a file upload',
		'a watchlist',
		'a date range',
		'a one-time code',
		'an app shell with navigation',
		'a loan calculator',
		'a money transfer',
		'a row menu',
		'an FAQ',
		'a stepper',
		'pagination',
		'a command palette',
		'a filters sheet'
	];
</script>

<DocPage
	title="Why Sveltier"
	lede="A coding agent can write a Svelte interface with or without a UI framework. With Sveltier it leaves you about half the code to review, a fifth of the CSS, and the dark mode, theming and accessibility nobody asked for."
>
	<p>
		The work an agent saves you is not the minutes it spends writing. It is what you do after: read
		the code, fix what it missed, keep pages consistent, and maintain all of it. We measured that
		part.
	</p>

	<h2 id="measured">What we measured</h2>
	<p>
		Twenty tasks a developer would hand an agent: {TASKS.join(', ')}. Each was given to Claude
		Sonnet in Claude Code, headless and without web access, in a fresh SvelteKit app, in December
		2026 with Sveltier 0.1.7. The prompt was the same in both setups except for one line: either the
		app <em>"uses Sveltier for its UI"</em>, or it
		<em>"has no UI library: build the UI yourself with Svelte and CSS"</em>. Neither setup could add
		dependencies.
	</p>
	<p>
		Every result was checked the same way: <code>svelte-check</code>, a production build, a
		Playwright test of the task by role and name, axe, and Svelte 5 syntax only. Then we counted
		what the agent left in <code>src/</code>, against the template it started from.
	</p>

	<h2 id="results">What it left you</h2>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="docs-table-scroll" role="region" aria-label="What the agent left" tabindex="0">
		<table class="docs-api">
			<thead>
				<tr>
					<th scope="col">After the agent finished</th>
					<th scope="col" class="docs-num">Svelte and CSS</th>
					<th scope="col" class="docs-num">Sveltier</th>
				</tr>
			</thead>
			<tbody>
				{#each ROWS as row (row.label)}
					<tr>
						<td class="why-label">{row.label}</td>
						<td class="docs-num">{row.svelte}</td>
						<td class="docs-num">{row.sveltier}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p>
		Nobody asked for dark mode, and no agent writing its own CSS added it. With Sveltier every app
		had it, because the theme pack in the root layout follows the system. The same goes for the
		keyboard and ARIA behaviour of dialogs, menus, tabs and fields: the components carry it, so the
		agent did not write it and you do not review it.
	</p>

	<h2 id="cost">What it costs</h2>
	<p>
		Both setups finished nearly every task: 20 of 20 with Sveltier, 17 of 20 without. Two of the
		three misses came from our tests expecting one way of doing it; one was a real contrast failure.
	</p>
	<p>
		Sveltier is not faster for the agent. It took a median of 11 turns per task against 5, and about
		twice the tokens, because it reads the docs for the installed version before writing. That is
		the time it spends getting the API right, and we are working to shorten it.
	</p>

	<h2 id="why">Where the difference comes from</h2>
	<ul>
		<li>
			<strong>One vocabulary.</strong> <code>variant</code>, <code>size</code>,
			<code>density</code>,
			<code>color</code> and <code>rounded</code> mean the same thing on every component, so a page is
			a few lines of components rather than markup and CSS.
		</li>
		<li>
			<strong>A theme, not colours.</strong> Colours, space, type and corners come from the theme's
			<code>--sv-*</code> variables, so pages agree with each other and switch theme together.
		</li>
		<li>
			<strong>Behaviour in the components.</strong> Keyboard, focus and ARIA follow the WAI-ARIA patterns
			and are tested in Chromium, Firefox and WebKit.
		</li>
		<li>
			<strong>Docs and errors made for agents.</strong> See
			<a href={resolve('getting-started/ai-agents')}>AI coding agents</a>.
		</li>
	</ul>
</DocPage>

<style>
	/* The labels are sentences: let them wrap, unlike the API tables' names. */
	.why-label {
		white-space: normal;
	}
</style>
