<script lang="ts">
	// The proof strip under the hero: five figures, read from the package's size-limit config where
	// they are the numbers CI enforces, over a slow ribbon of the components that have a budget.
	import config from '../../../../../packages/sveltier/size.config.js';
	import { PACKS } from '../site.js';

	interface Entry {
		name: string;
		limit: string;
	}

	const all = config as Entry[];
	const components = all.filter((entry) => /^[A-Z]/.test(entry.name)).map((entry) => entry.name);
	const typical = all.find((entry) => entry.name.startsWith('typical app'))?.limit ?? '';
</script>

<div class="landing-proof">
	<dl class="landing-stats" aria-label="At a glance" data-reveal="stagger">
		<div>
			<dt>Runtime dependencies</dt>
			<dd>0</dd>
		</div>
		<div>
			<dt>A typical app, gzipped</dt>
			<dd>{typical}</dd>
		</div>
		<div>
			<dt>Components with a size budget in CI</dt>
			<dd>{components.length}</dd>
		</div>
		<div>
			<dt>Browser engines in every test run</dt>
			<dd>3</dd>
		</div>
		<div>
			<dt>Theme packs, contrast-tested</dt>
			<dd>{PACKS.length}</dd>
		</div>
	</dl>
	<div class="landing-ribbon" aria-hidden="true">
		<div class="landing-ribbon__track">
			{#each [0, 1] as copy (copy)}
				<span class="landing-ribbon__set">
					{#each components as name (name)}<span>{name}</span>{/each}
				</span>
			{/each}
		</div>
	</div>
</div>
