<script lang="ts">
	// Size budgets, read from the package's size-limit config: the numbers CI enforces. Three
	// figures and the shape of every budget at a glance; the full table folds away.
	import config from '../../../../../packages/sveltier/size.config.js';

	interface Entry {
		name: string;
		limit: string;
	}

	function bytes(limit: string): number {
		const [value = '0', unit = 'B'] = limit.split(' ');
		return Number(value) * (unit.toUpperCase() === 'KB' ? 1000 : 1);
	}

	const all = config as Entry[];
	const components = all
		.filter((entry) => /^[A-Z]/.test(entry.name))
		.map((entry) => ({ name: entry.name, limit: entry.limit, size: bytes(entry.limit) }));
	const bySize = [...components].sort((a, b) => b.size - a.size);
	const largest = bySize[0]?.size ?? 1;
	const median = bySize[Math.floor(bySize.length / 2)]?.limit ?? '';
	const typical = all.find((entry) => entry.name.startsWith('typical app'))?.limit ?? '';
	const total = all.find((entry) => entry.name.startsWith('index'))?.limit ?? '';
</script>

<section class="landing-section" aria-labelledby="size-title">
	<header class="landing-head">
		<p class="landing-kicker">Small by design</p>
		<h2 id="size-title">Zero dependencies, and a budget on every entry</h2>
		<p>
			Each component's own JavaScript and CSS, gzipped, as CI enforces it: a change that grows past
			its budget fails the build.
		</p>
	</header>

	<div class="landing-card landing-size">
		<dl class="landing-stats">
			<div>
				<dt>Runtime dependencies</dt>
				<dd>0</dd>
			</div>
			<div>
				<dt>A typical app</dt>
				<dd>{typical}</dd>
			</div>
			<div>
				<dt>Median component</dt>
				<dd>{median}</dd>
			</div>
			<div>
				<dt>Everything, {components.length} entries</dt>
				<dd>{total}</dd>
			</div>
		</dl>
		<div
			class="landing-spark"
			role="img"
			aria-label="Budgets of {components.length} components, from {bySize[0]?.name} at {bySize[0]
				?.limit} down to {bySize.at(-1)?.name} at {bySize.at(-1)?.limit}"
		>
			{#each bySize as entry (entry.name)}
				<span style:block-size="{(entry.size / largest) * 100}%" title="{entry.name}: {entry.limit}"
				></span>
			{/each}
		</div>
		<details class="landing-details">
			<summary>Every budget</summary>
			<table class="landing-table">
				<caption class="docs-visually-hidden">Size budget per component, gzip</caption>
				<thead>
					<tr><th scope="col">Entry</th><th scope="col">Budget</th></tr>
				</thead>
				<tbody>
					{#each components as entry (entry.name)}
						<tr>
							<th scope="row">{entry.name}</th>
							<td class="docs-num">{entry.limit}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</details>
	</div>
</section>
