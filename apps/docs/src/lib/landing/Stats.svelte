<script lang="ts">
	// Four figures under the examples, read from the package's size-limit config: the numbers CI
	// enforces.
	import config from '../../../../../packages/sveltier/size.config.js';
	import { PACKS } from '../site.js';

	interface Entry {
		name: string;
		limit: string;
	}

	const all = config as Entry[];
	const components = all.filter((entry) => /^[A-Z]/.test(entry.name));
	const typical = all.find((entry) => entry.name.startsWith('typical app'))?.limit ?? '';
</script>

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
		<dt>Theme packs, contrast-tested</dt>
		<dd>{PACKS.length}</dd>
	</div>
</dl>
