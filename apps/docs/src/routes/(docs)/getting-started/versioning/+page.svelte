<script lang="ts">
	import DocPage from '#lib/docs/DocPage.svelte';
</script>

<DocPage
	title="Versioning"
	lede="Sveltier follows semantic versioning. A minor or patch update never breaks code that uses the public API; a change that would waits for the next major version."
>
	<h2 id="public-api">What the promise covers</h2>
	<p>A major version is needed to remove or incompatibly change any of these:</p>
	<ul>
		<li>
			<strong>Exports, props and types</strong>: every value and type the package exports, every
			prop with its type and default, and every callback with its arguments.
		</li>
		<li>
			<strong>CSS custom properties</strong>: the theme contract (<code>--sv-font-*</code>,
			<code>--sv-radius-*</code>, <code>--sv-duration-*</code> and the rest), the colours (<code
				>--sv-color-primary</code
			>, <code>--sv-color-on-primary</code>) and the shared scale (<code>--sv-space-21</code>,
			<code>--sv-text-sm</code>, <code>--sv-control-md</code>). The names stay; a value may be tuned
			in a minor version, as a theme pack's look may.
		</li>
		<li>
			<strong>Error codes</strong>: an <code>SVxxxx</code> code keeps its meaning. Its words may get clearer.
		</li>
	</ul>
	<p>
		The package ships the whole list as <code>api.md</code>, written by the build from the
		declarations. Continuous integration fails a change that removes a name from it without a major
		version.
	</p>

	<h2 id="not-covered">What may change in a minor version</h2>
	<ul>
		<li>
			<strong>Class names and markup.</strong> The <code>sv-*</code> classes and the elements a component
			renders are how it is built, not how it is used. Style a component through its props and the custom
			properties above, and test it by role and name, as the docs do.
		</li>
		<li>
			<strong>The look.</strong> Spacing, motion and colours of the built-in theme packs may be refined.
		</li>
		<li>
			<strong>New warnings.</strong> A development build may warn about a mistake it did not catch before.
			Production builds never warn.
		</li>
		<li>
			<strong>The lowest Svelte version.</strong> Sveltier needs Svelte 5.40 or newer. A minor version
			may raise it, and says so in the changelog.
		</li>
	</ul>

	<h2 id="deprecations">Renamed and removed props</h2>
	<p>
		A prop that is renamed keeps working under its old name until the next major version. Its type
		is marked <code>@deprecated</code> with the new name, so the editor strikes it through, and a development
		build warns with the code SV4008 and the name to use. Moving to the new name is a search and replace
		that can be done at any time before the major version removes the old one.
	</p>

	<h2 id="changelog">Upgrading</h2>
	<p>
		Every version has an entry in the changelog, which ships in the package as
		<code>CHANGELOG.md</code> and is on
		<a
			href="https://github.com/sveltier/sveltier/blob/main/packages/sveltier/CHANGELOG.md"
			rel="external">GitHub</a
		>. A major version lists each breaking change with the code that replaces it.
	</p>
</DocPage>
