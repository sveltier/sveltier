<script lang="ts">
	// An inbox: a searchable message list beside the open message, with archive and an undo.
	import { mdiArchiveOutline, mdiMagnify, mdiReply, mdiStarOutline } from '@mdi/js';
	import {
		Avatar,
		Badge,
		Button,
		Card,
		Chip,
		Icon,
		List,
		ListItem,
		SegmentedControl,
		TextField,
		Tooltip,
		useToast
	} from '@sveltier/ui';
	import { MESSAGES, type Message } from './data.js';

	const VIEWS = [
		{ value: 'all', label: 'All' },
		{ value: 'unread', label: 'Unread' }
	];

	const toast = useToast();
	let messages = $state<Message[]>([...MESSAGES]);
	let view = $state('all');
	let query = $state('');
	let openId = $state<string | null>(MESSAGES[0]!.id);

	const shown = $derived(
		messages.filter(
			(message) =>
				(view === 'all' || message.unread) &&
				`${message.from.label} ${message.subject}`
					.toLowerCase()
					.includes(query.trim().toLowerCase())
		)
	);
	const unread = $derived(messages.filter((message) => message.unread).length);
	const open = $derived(messages.find((message) => message.id === openId) ?? null);

	function read(id: string) {
		openId = id;
		messages = messages.map((message) =>
			message.id === id ? { ...message, unread: false } : message
		);
	}

	function archive(target: Message) {
		const before = messages;
		messages = messages.filter((message) => message.id !== target.id);
		openId = messages[0]?.id ?? null;
		toast.show('Conversation archived', {
			action: {
				label: 'Undo',
				onclick: () => {
					messages = before;
					openId = target.id;
				}
			}
		});
	}
</script>

<div class="app">
	<header class="app-head">
		<div>
			<h3 class="app-title">
				Inbox
				{#if unread}<Badge content={unread} label="{unread} unread" />{/if}
			</h3>
			<p class="app-sub">team@acme.example</p>
		</div>
		<div class="app-tools">
			<TextField
				aria-label="Search mail"
				placeholder="Search mail"
				type="search"
				size="sm"
				bind:value={query}
			>
				{#snippet prepend()}<Icon path={mdiMagnify} />{/snippet}
			</TextField>
			<SegmentedControl options={VIEWS} bind:value={view} size="sm" aria-label="Show" />
		</div>
	</header>

	<div class="app-mail">
		<nav aria-label="Messages">
			<List nav density="compact">
				{#each shown as message (message.id)}
					<ListItem
						title={message.from.label}
						subtitle={message.subject}
						active={message.id === openId}
						onclick={() => read(message.id)}
					>
						{#snippet prepend()}<Avatar size="sm">{message.from.initials}</Avatar>{/snippet}
						{#snippet detail()}
							<span class="app-mail__time" class:is-unread={message.unread}>{message.time}</span>
						{/snippet}
					</ListItem>
				{:else}
					<p class="app-sub app-mail__empty">No messages match.</p>
				{/each}
			</List>
		</nav>

		{#if open}
			<Card title={open.subject} subtitle="{open.from.label} · {open.time}" level={4}>
				{#snippet append()}<Chip size="sm" variant="tonal">{open.label}</Chip>{/snippet}
				<p class="app-mail__body">{open.body}</p>
				{#snippet actions()}
					<Button size="sm" onclick={() => toast.show(`Reply to ${open.from.label} started`)}>
						{#snippet prepend()}<Icon path={mdiReply} />{/snippet}
						Reply
					</Button>
					<Tooltip text="Archive">
						{#snippet trigger(attributes)}
							<Button
								{...attributes}
								icon
								size="sm"
								variant="text"
								aria-label="Archive"
								onclick={() => archive(open)}
							>
								<Icon path={mdiArchiveOutline} />
							</Button>
						{/snippet}
					</Tooltip>
					<Tooltip text="Star">
						{#snippet trigger(attributes)}
							<Button
								{...attributes}
								icon
								size="sm"
								variant="text"
								aria-label="Star"
								onclick={() => toast.show('Starred')}
							>
								<Icon path={mdiStarOutline} />
							</Button>
						{/snippet}
					</Tooltip>
				{/snippet}
			</Card>
		{:else}
			<p class="app-sub">Inbox zero.</p>
		{/if}
	</div>
</div>
