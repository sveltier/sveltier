<script lang="ts">
	// A product team's overview: figures that count to their value, projects whose traffic moves
	// while they are on screen, an invite form, recent activity and where visitors come from.
	import {
		Amount,
		Avatar,
		Card,
		Delta,
		List,
		ListItem,
		Odometer,
		ProgressLinear,
		SegmentedControl,
		Table,
		type TableColumn
	} from '@sveltier/ui';
	import { ACTIVITY, PROJECTS, SOURCES, drift, type Project } from './data.js';
	import Invite from './Invite.svelte';

	const TICK = 1618;
	const PERCENT = { style: 'percent', maximumFractionDigits: 1 } as const;
	const COUNT = { maximumFractionDigits: 0 } as const;
	const PERIODS = (['24h', '7d', '30d', '90d'] as const).map((value) => ({ value, label: value }));

	let projects = $state<Project[]>([...PROJECTS]);
	let period = $state<(typeof PERIODS)[number]['value']>('7d');

	const visitors = $derived(projects.reduce((sum, project) => sum + project.visitors, 0));
	const before = PROJECTS.reduce((sum, project) => sum + project.before, 0);

	const columns: TableColumn<Project>[] = [
		{ key: 'name', label: 'Project', rowHeader: true, cell: name },
		{ key: 'progress', label: 'Progress', cell: progress },
		{ key: 'visitors', label: 'Visitors', sort: true, cell: count },
		{ key: 'before', label: 'Change', cell: change }
	];

	// Traffic moves only while the screen is in view.
	function ticking(node: HTMLElement) {
		let timer: ReturnType<typeof setInterval> | undefined;
		const observer = new IntersectionObserver(([entry]) => {
			clearInterval(timer);
			if (entry?.isIntersecting) timer = setInterval(() => (projects = projects.map(drift)), TICK);
		});
		observer.observe(node);
		return () => {
			observer.disconnect();
			clearInterval(timer);
		};
	}
</script>

{#snippet name(project: Project)}
	<span class="app-payee">
		<Avatar size="sm">{project.owner.initials}</Avatar>
		<span class="app-asset">
			<b>{project.name}</b>
			<span>{project.owner.label}</span>
		</span>
	</span>
{/snippet}

{#snippet progress(project: Project)}
	<span class="app-progress">
		<ProgressLinear value={project.progress} label="{project.name}: {project.progress}% done" />
		<span>{project.progress}%</span>
	</span>
{/snippet}

{#snippet count(project: Project)}
	<Amount value={project.visitors} format={COUNT} flash />
{/snippet}

{#snippet change(project: Project)}
	<Delta value={(project.visitors - project.before) / project.before} format={PERCENT} arrow />
{/snippet}

<div class="app" {@attach ticking}>
	<header class="app-head">
		<div>
			<h3 class="app-title">Overview</h3>
			<p class="app-sub">Acme workspace · 5 projects</p>
		</div>
		<SegmentedControl options={PERIODS} bind:value={period} size="sm" aria-label="Period" />
	</header>

	<div class="app-kpis">
		<Card title="Visitors" level={4}>
			<p class="app-figure"><Odometer value={visitors} format={COUNT} /></p>
			<Delta value={(visitors - before) / before} format={PERCENT} arrow />
		</Card>
		<Card title="Sign-ups" level={4}>
			<p class="app-figure"><Amount value={2318} format={COUNT} /></p>
			<Delta value={0.084} format={PERCENT} arrow />
		</Card>
		<Card title="Open tasks" level={4}>
			<p class="app-figure"><Amount value={47} format={COUNT} /></p>
			<span class="app-sub">12 due this week</span>
		</Card>
		<Card title="Uptime" level={4}>
			<p class="app-figure">99.98%</p>
			<ProgressLinear value={99.98} label="Uptime: 99.98%" color="success" />
		</Card>
	</div>

	<div class="app-grid">
		<Card title="Projects" subtitle="Live traffic" level={4}>
			<Table aria-label="Projects" {columns} items={projects} itemKey="id" density="compact" />
		</Card>
		<Card title="Invite a teammate" level={4}>
			<Invite />
		</Card>
	</div>

	<div class="app-grid">
		<Card title="Recent activity" level={4}>
			<List density="compact">
				{#each ACTIVITY as item (item.what)}
					<ListItem title={item.who.label} subtitle={item.what}>
						{#snippet prepend()}<Avatar size="sm">{item.who.initials}</Avatar>{/snippet}
						{#snippet append()}<span class="app-sub">{item.when}</span>{/snippet}
					</ListItem>
				{/each}
			</List>
		</Card>
		<Card title="Where visitors come from" level={4}>
			<ul class="app-bars">
				{#each SOURCES as source (source.label)}
					<li>
						<span>{source.label}</span>
						<span class="app-sub">{source.share}%</span>
						<ProgressLinear value={source.share * 2} label="{source.label}: {source.share}%" />
					</li>
				{/each}
			</ul>
		</Card>
	</div>
</div>
