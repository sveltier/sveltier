<script lang="ts">
	// Tasks: a search, filters by status, a table with priorities and owners, and pages.
	import { mdiMagnify, mdiPlus } from '@mdi/js';
	import {
		Avatar,
		Button,
		Chip,
		Icon,
		Pagination,
		Table,
		TextField,
		Tooltip,
		useToast,
		type Color,
		type TableColumn
	} from '@sveltier/ui';
	import { STATUSES, TASKS, type Priority, type Status, type Task } from './data.js';

	const PAGE_SIZE = 6;
	const TONE: Record<Priority, Color> = { Low: 'neutral', Medium: 'warning', High: 'error' };
	const DATE = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

	const toast = useToast();
	let query = $state('');
	let status = $state<Status | null>(null);
	let page = $state(1);

	const shown = $derived(
		TASKS.filter(
			(task) =>
				(!status || task.status === status) &&
				task.title.toLowerCase().includes(query.trim().toLowerCase())
		)
	);
	const pages = $derived(Math.max(1, Math.ceil(shown.length / PAGE_SIZE)));
	const rows = $derived(shown.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE));

	const columns: TableColumn<Task>[] = [
		{ key: 'id', label: 'Task' },
		{ key: 'title', label: 'Title', rowHeader: true },
		{ key: 'status', label: 'Status' },
		{ key: 'priority', label: 'Priority', cell: priority },
		{ key: 'assignee', label: 'Owner', cell: owner },
		{ key: 'due', label: 'Due', cell: due }
	];

	function filter(next: Status | null) {
		status = next;
		page = 1;
	}
</script>

{#snippet priority(task: Task)}
	<Chip size="sm" variant="tonal" color={TONE[task.priority]}>{task.priority}</Chip>
{/snippet}

{#snippet owner(task: Task)}
	<span class="app-payee">
		<Avatar size="sm">{task.assignee.initials}</Avatar>
		{task.assignee.label}
	</span>
{/snippet}

{#snippet due(task: Task)}
	<time datetime={task.due}>{DATE.format(new Date(`${task.due}T00:00`))}</time>
{/snippet}

<div class="app">
	<header class="app-head">
		<div>
			<h3 class="app-title">Tasks</h3>
			<p class="app-sub">{TASKS.length} in this sprint</p>
		</div>
		<div class="app-tools">
			<TextField
				aria-label="Search tasks"
				placeholder="Search tasks"
				type="search"
				size="sm"
				bind:value={() => query, (value) => ((query = value), (page = 1))}
			>
				{#snippet prepend()}<Icon path={mdiMagnify} />{/snippet}
			</TextField>
			<Tooltip text="Add a task to this sprint">
				{#snippet trigger(attributes)}
					<Button {...attributes} size="sm" onclick={() => toast.show('Task created')}>
						{#snippet prepend()}<Icon path={mdiPlus} />{/snippet}
						New task
					</Button>
				{/snippet}
			</Tooltip>
		</div>
	</header>

	<div class="app-chips" role="group" aria-label="Status">
		<Chip selected={status === null} onchange={() => filter(null)}>All</Chip>
		{#each STATUSES as item (item)}
			<Chip selected={status === item} onchange={(on) => filter(on ? item : null)}>{item}</Chip>
		{/each}
	</div>

	<Table aria-label="Tasks" {columns} items={rows} itemKey="id" density="compact">
		{#snippet empty()}No tasks match.{/snippet}
	</Table>

	<footer class="app-foot">
		<span class="app-sub">{shown.length} tasks</span>
		<Pagination count={pages} bind:page size="sm" />
	</footer>
</div>
