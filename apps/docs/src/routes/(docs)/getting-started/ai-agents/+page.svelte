<script lang="ts">
	import { resolve } from '$app/paths';
	import Code from '#lib/docs/Code.svelte';
	import DocPage from '#lib/docs/DocPage.svelte';
	import { pageHref } from '#lib/docs/href.js';

	const TYPE_ERROR = `<Button variant="ghost">Save</Button>
<!-- Type '"ghost"' is not assignable to type
     '"text" | "elevated" | "flat" | "tonal" | "outlined" | "plain" | undefined'. -->`;
	const CHECK = 'npx sveltier check --url http://localhost:5173';
	const REPORT = `sveltier check: 2 errors, 1 warning, 1 hint

src/routes/+page.svelte
  14:22  error  color-literal  \`background: #fff\` types a colour by hand: it ignores the theme and stays the same in dark mode. Use var(--sv-color-surface) or var(--sv-color-background); DESIGN.md (npx sveltier init) lists the theme's colours.
  21:14  warning  space-scale  \`12px\` in \`padding\` is off the spacing scale (2, 3, 5, 8, 13, 21, 34, 55, 89, 144 px). Use the nearest step, var(--sv-space-13).
  8:2  hint  component  a <table> written by hand: Table from @sveltier/ui already does it, themed and accessible. Keep yours if it is on purpose.

page /activity
  light 375  error  overflow  Wider than a 375 px phone, so it scrolls sideways: div.filters "Buy Sell Filled Open…" is 517 px wide. Let it wrap, shrink or scroll inside its own container.

Screenshots, to look at the pages:
  .sveltier/check/home-light-1280.png
  …`;
</script>

<DocPage
	title="AI coding agents"
	lede="Sveltier is a UI framework for Svelte 5 built for coding agents such as Claude Code, Cursor, GitHub Copilot and Codex. The package carries the docs of its own version, the types list what is valid, and errors say how to fix them."
>
	<p>
		Agents do not remember a library, often remember an older version of it, cannot see the screen,
		and learn by running code and fixing what breaks. Each section below answers one of those.
	</p>

	<h2 id="setup">Set up an app</h2>
	<p>Install the package, then point the app's agents at its docs once:</p>
	<Code title="Terminal" lang="sh" code="npx sveltier init" />
	<p>
		It writes a Sveltier section into <code>AGENTS.md</code> pointing at
		<code>node_modules/@sveltier/ui/llms.txt</code>, replaced in place when you run it again after
		an upgrade. If the app has a <code>CLAUDE.md</code>, it imports <code>AGENTS.md</code> there
		too. If the app has a <code>.claude</code> folder, it installs the Sveltier skill. In a
		workspace, run it in the app's folder (<code>pnpm --filter &lt;app&gt; exec sveltier init</code
		>): it finds the repository root above, where <code>CLAUDE.md</code> and <code>.claude</code>
		usually live. The skill goes in the root's <code>.claude</code>, or the app's when the root has
		none, so agents find one copy. When the app's root layout has no <code>UIProvider</code> yet, it wraps
		the layout's children in one with the Monolith theme pack, or writes the layout if a SvelteKit app
		has none; a layout it cannot change safely is left as it is, with what to do.
	</p>
	<p>
		Last, when the root layout uses a theme pack as it ships, it writes <code>DESIGN.md</code>, the
		look of that pack: its colours, type, space, corners and motion, each with the
		<code>--sv-*</code> variable to use, in the open format coding agents read for how an app should
		look. Themes of your own, made with <code>defineTheme</code>, get none, since a pack's would
		describe another look: start from the pack's in <code>node_modules/@sveltier/ui/design/</code>
		and write in what you change. A <code>DESIGN.md</code> of your own stays as it is.
	</p>

	<h2 id="docs">Docs for the installed version</h2>
	<p>
		Everything an agent reads ships inside the package, so it always matches the version installed,
		with no network and no guessing from older training data. All of it is generated from the same
		types your editor checks.
	</p>
	<ul>
		<li><code>llms.txt</code>: setup, conventions and an index of every component.</li>
		<li>
			<code>llms-full.txt</code>: the same, with every component's props, types and defaults.
		</li>
		<li>
			<code>docs/&lt;group&gt;/&lt;page&gt;.md</code>: one page per component, with its examples and
			every prop.
		</li>
		<li><code>components.json</code>: the props of every component, as JSON.</li>
		<li>
			<code>api.md</code>: the whole public API on one page, with every export, every prop, the
			<code>--sv-*</code> custom properties and the error codes.
		</li>
		<li>
			<code>design/&lt;pack&gt;.md</code>: the look of each theme pack, the source of
			<code>DESIGN.md</code>.
		</li>
	</ul>
	<!-- eslint-disable svelte/no-navigation-without-resolve -- pageHref() calls resolve() -->
	<p>
		On the web, the same reference is at <a href={pageHref('llms.txt')} data-sveltekit-reload
			>llms.txt</a
		>
		and <a href={pageHref('llms-full.txt')} data-sveltekit-reload>llms-full.txt</a>, and each pack's
		DESIGN.md at
		<a href={pageHref('design/monolith.md')} data-sveltekit-reload>design/monolith.md</a>.
	</p>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->

	<h2 id="types">Types that list the valid values</h2>
	<p>
		Every component takes the same names for the same things (<code>variant</code>,
		<code>size</code>, <code>density</code>, <code>color</code>, <code>rounded</code>), so what an
		agent learns on one component holds on the next. A wrong value fails the type check, and the
		error lists the values that work:
	</p>
	<Code title="svelte-check" lang="svelte" code={TYPE_ERROR} />
	<p>
		Every <code>&lt;Name&gt;Props</code> type has a summary, its defaults and an example, which the editor
		and the agent see on hover or in the declaration file.
	</p>

	<h2 id="errors">Errors that say how to fix them</h2>
	<p>
		A mistake the types cannot catch raises a message with a stable code, such as
		<code>[sveltier SV1008]</code>: what happened, the values that are valid, the fix, and a link to
		its entry on the <a href={resolve('errors')}>Errors</a> page. An agent that runs the app or its tests
		can act on it without searching. Warnings come from development builds only; production builds carry
		none of them.
	</p>

	<h2 id="checking">Checking what it built</h2>
	<p>
		An agent cannot see the screen. <code>npx sveltier check</code> looks for it: in
		<code>src/</code>, colours typed by hand, spacing off the scale, Svelte 4 syntax, a root layout
		without <code>UIProvider</code> and markup a component already makes; then, with the address of
		the running app, each page in light and dark at 375 and 1280 px, in the app's own Playwright:
		accessibility with axe (when the app has <code>axe-core</code>), parts that stay light in dark
		mode, sideways scrolling on a phone, focus without a visible ring, and console errors. Each
		finding says what to do, it exits with 1 on errors, and <code>--json</code> gives the same to
		tools. The <code>AGENTS.md</code> section that <code>init</code> writes tells the agent to run it
		after each page.
	</p>
	<Code title="Terminal" lang="sh" code={CHECK} />
	<Code title="Output" lang="text" code={REPORT} />
	<p>
		It saves a screenshot of each view in <code>.sveltier/check/</code>, for an agent that reads
		images. Without Playwright in the app (<code>npx sv add playwright</code>), it checks the source
		only. A line that holds <code>sveltier-check-ignore</code>, or the line below it, is left out,
		for a colour that must stay the same, such as a partner's logo. An agent with a browser tool can
		also open the pages it changed, in dark mode and at a phone width, and try them with the
		keyboard.
	</p>
	<p>
		It also checks against a reference. The
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- pageHref() calls resolve() -->
		<a href={pageHref('examples/gallery/light/brand/default')}>component gallery</a> shows every
		component in its main states, with one stable URL per mode, accent and density (<code
			>examples/gallery/&lt;light|dark&gt;/&lt;brand|amber&gt;/&lt;compact|default|comfortable&gt;</code
		>), to compare a screenshot with. Every component follows the WAI-ARIA patterns, so a test that
		finds a control by its role and name finds it here.
	</p>
	<p>
		Svelte's own tools for agents, including an MCP server and an autofixer for Svelte 5 code, are
		listed at <a href="https://svelte.dev/docs/ai" rel="external">svelte.dev/docs/ai</a>. They work
		alongside Sveltier's docs.
	</p>
</DocPage>
