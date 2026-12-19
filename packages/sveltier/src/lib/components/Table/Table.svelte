<script lang="ts" generics="T, K extends keyof T = keyof T">
	// Items in rows and columns, sortable by the headers. See TableProps for the props.
	import type { Attachment } from 'svelte/attachments';
	import {
		checkValue,
		DEV,
		warnDetail,
		warnDuplicates,
		warnPinned,
		warnRenamed,
		warnUnnamed
	} from '#dev';
	import { useDefaults } from '../../core/defaults/context.js';
	import { useLocale } from '../../core/locale/locale.js';
	import { sharedClasses } from '../../core/props/classes.js';
	import { move } from '../../primitives/motion/motion.js';
	import '../../styles/visually-hidden.css';
	import { compareValues } from './sort.js';
	import './table.css';
	import {
		SORT_DIRECTIONS,
		TABLE_COLUMN_STACKS,
		TABLE_STACKS,
		type TableAlign,
		type TableColumn,
		type TableDefaults,
		type TableProps,
		type TableSort
	} from './types.js';

	let {
		color,
		size,
		density,
		hover,
		items,
		columns,
		itemKey,
		sortBy = $bindable(),
		onsort,
		stack,
		caption,
		loading = false,
		empty,
		rowAttributes,
		rowHref,
		onrowclick,
		detail,
		multiple = false,
		expanded = $bindable(),
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledby,
		'aria-describedby': ariaDescribedby,
		class: className,
		ref = $bindable(null),
		...rest
	}: TableProps<T, K> = $props();

	const resolve = useDefaults<TableDefaults>('Table', {
		color: 'primary',
		size: 'md',
		density: 'default',
		hover: false
	});
	const p = $derived(resolve({ color, size, density, hover }));
	const locale = useLocale();
	const id = $props.id();
	let table = $state<HTMLTableElement>();

	// Every column has a key or an id; with T still open, TypeScript cannot tell which one.
	const nameOf = (column: TableColumn<T>): string => (column.key ?? column.id) as string;
	// A key column reads the item; an id column computes its value, or has none beside its cell.
	const valueOf = (column: TableColumn<T>, item: T): unknown =>
		column.key === undefined ? column.value?.(item) : item[column.key as keyof T];

	// Numbers line up at the end unless the column says otherwise, read from its first value. A
	// reading is kept while there are no values, so a table that empties to load again holds still.
	const read: Record<string, TableAlign> = {};
	const aligns = $derived(
		columns.map((column): TableAlign => {
			if (column.align) return column.align;
			const name = nameOf(column);
			const item = items.find((item) => valueOf(column, item) != null);
			if (item === undefined) return read[name] ?? 'start';
			const value = valueOf(column, item);
			const align = typeof value === 'number' || typeof value === 'bigint' ? 'end' : 'start';
			read[name] = align;
			return align;
		})
	);

	// The column that names a row: its row header, or its first column. A row that is pressed
	// shows its name as the link or button, so keyboards and screen readers reach it there.
	const naming = $derived(
		Math.max(
			0,
			columns.findIndex((column) => column.rowHeader)
		)
	);

	/** What a press on a cell may land on that is not the row's to take. */
	const CONTROLS =
		'a[href], button, input, select, textarea, label, summary, [role="button"], [role="link"], [contenteditable]';

	// A press anywhere on a row presses its name, but on the controls of its cells, the name
	// among them, and at the end of a text selection. A browser drops the keys of a click it did
	// not make itself, so a link pressed for a new tab, with Ctrl, Cmd or the middle button, is
	// opened in one here.
	const press: Attachment<HTMLTableRowElement> = (row) => {
		const forward = (event: MouseEvent) => {
			const control = (event.target as Element).closest(CONTROLS);
			if (control && row.contains(control)) return;
			const name = row.querySelector<HTMLElement>('.sv-table__link');
			const aside = event.ctrlKey || event.metaKey || event.button === 1;
			// Firefox selects a cell on a Ctrl press, which is no text being chosen.
			if (!name || (!aside && getSelection()?.isCollapsed === false)) return;
			if (name instanceof HTMLAnchorElement && aside) {
				event.preventDefault();
				window.open(name.href, '_blank', 'noopener');
			} else if (event.button === 0) {
				name.click();
			}
		};
		row.addEventListener('click', forward);
		row.addEventListener('auxclick', forward);
		return () => {
			row.removeEventListener('click', forward);
			row.removeEventListener('auxclick', forward);
		};
	};

	// The primary figures share the first line of a block, a column each.
	const primaries = $derived(columns.filter((column) => column.stack === 'primary').length);

	// A number the table shows itself is a figure; a cell snippet sets its own content's face.
	const isFigure = (column: TableColumn<T>, item: T): boolean => {
		const value = column.cell ? undefined : valueOf(column, item);
		return typeof value === 'number' || typeof value === 'bigint';
	};

	const collator = $derived(new Intl.Collator(locale.locale, { numeric: true }));

	// The items in the order of the sorted column, empty values last either way.
	const rows = $derived.by(() => {
		const column =
			sortBy && columns.find((column) => column.sort && nameOf(column) === sortBy?.column);
		if (!column || !sortBy) return items;
		const sign = sortBy.direction === 'descending' ? -1 : 1;
		const { sort } = column;
		if (typeof sort === 'function') return [...items].sort((a, b) => sign * sort(a, b));
		return [...items].sort((a, b) => {
			const x = valueOf(column, a);
			const y = valueOf(column, b);
			if (x == null || y == null) return x == null ? (y == null ? 0 : 1) : -1;
			return sign * compareValues(x, y, collator);
		});
	});

	// Rows slide to their new places when the order changes, up to this many; a longer table
	// jumps, so it sorts fast.
	const MOVING = 89;

	// A row is known by its itemKey value, or by its item without one.
	const keyOf = (item: T): unknown => (itemKey === undefined ? item : item[itemKey]);

	// The keys of the rows whose detail is open: one or none, unless the table takes several.
	const opened = $derived<readonly unknown[]>(
		Array.isArray(expanded) ? expanded : expanded == null ? [] : [expanded]
	);
	const isOpen = (item: T): boolean => opened.includes(keyOf(item));

	// The ids of a row's name and detail, by its place in the order shown.
	const rowIds = $derived(new Map(rows.map((item, i) => [keyOf(item), `${id}-row-${i}`])));
	const rowId = (item: T): string | undefined => rowIds.get(keyOf(item));

	// The row the user has just opened, whose detail scrolls into view once it shows. A row open
	// from the start, or opened by the app, leaves the page where it is.
	let revealing: unknown;

	function setOpen(key: unknown, next: boolean) {
		const others = opened.filter((other) => other !== key);
		if (multiple) expanded = (next ? [...others, key] : others) as T[K][];
		else expanded = (next ? key : null) as T[K] | null;
	}

	function toggleDetail(item: T) {
		const next = !isOpen(item);
		if (next) revealing = keyOf(item);
		setOpen(keyOf(item), next);
	}

	// Closing from inside the detail gives the focus back to the row, where it was opened.
	function closeDetail(item: T) {
		setOpen(keyOf(item), false);
		document.getElementById(`${rowId(item)}-name`)?.focus();
	}

	const reveal =
		(key: unknown): Attachment<HTMLElement> =>
		(node) => {
			if (key !== revealing) return;
			revealing = undefined;
			node.scrollIntoView({ block: 'nearest' });
		};

	// A header sorts ascending, then descending, then gives back the order of the items.
	function toggle(column: TableColumn<T>) {
		const name = nameOf(column);
		const next: TableSort | undefined =
			sortBy?.column !== name
				? { column: name, direction: 'ascending' }
				: sortBy.direction === 'ascending'
					? { column: name, direction: 'descending' }
					: undefined;
		sortBy = next;
		onsort?.(next);
	}

	// A table wider or taller than its box scrolls, so the box becomes a named region that
	// keyboard users can focus and scroll (WCAG 2.1.1). Scrolling across, it also draws the edge
	// of a pinned column.
	let scrollable = $state(false);
	let across = $state(false);
	let boxSize = $state(0);
	function watchOverflow(node: HTMLDivElement) {
		const update = () => {
			boxSize = node.clientWidth;
			across = node.scrollWidth > node.clientWidth;
			scrollable = across || node.scrollHeight > node.clientHeight;
		};
		const observer = new ResizeObserver(update);
		observer.observe(node);
		if (table) observer.observe(table);
		return () => observer.disconnect();
	}

	if (DEV) {
		$effect(() => {
			if (!caption) warnUnnamed('Table', table, 'a caption');
		});
		$effect(() =>
			warnDuplicates(
				'Table',
				'columns',
				columns.map(nameOf),
				'Give each column its own key, or an id with a value function for a computed one.'
			)
		);
		$effect(() =>
			warnPinned(
				'Table',
				columns.filter((column) => column.pinned).map((column) => column.label)
			)
		);
		$effect(() => {
			if (stack) checkValue('Table', 'stack', stack, TABLE_STACKS);
		});
		$effect(() => {
			if (detail) warnDetail('Table', { itemKey, rowHref, onrowclick });
		});
		$effect(() => {
			for (const column of columns) {
				checkValue(
					'Table',
					`the stack of column '${column.label}'`,
					column.stack,
					TABLE_COLUMN_STACKS
				);
				warnRenamed('Table', "a column's primary", "stack: 'primary'", column.primary);
			}
		});
		$effect(() => {
			if (!sortBy) return;
			const sortable = columns.filter((column) => column.sort).map(nameOf);
			checkValue('Table', 'sortBy.column', sortBy.column, sortable, 'Sort by a column with sort.');
			checkValue('Table', 'sortBy.direction', sortBy.direction, SORT_DIRECTIONS);
		});
	}
</script>

{#snippet content(column: TableColumn<T>, item: T, href: string | undefined, name: boolean)}
	{@const value = valueOf(column, item)}
	{#if stack}
		<!-- Blocks show the label beside the value, but for the row's name and the columns placed
		     beside or under it; the header already names the cell, so screen readers skip it. -->
		{#if !column.hideLabel && !column.rowHeader && column.stack === undefined}
			<span class="sv-table__label" aria-hidden="true">{column.label}</span>
		{/if}
		<span class="sv-table__value">{@render named(column, item, value, href, name)}</span>
	{:else}
		{@render named(column, item, value, href, name)}
	{/if}
{/snippet}

<!-- The name of a row that is pressed is its link or its button. -->
{#snippet named(
	column: TableColumn<T>,
	item: T,
	value: unknown,
	href: string | undefined,
	name: boolean
)}
	{#if name && detail}
		{@render disclosure(column, item, value)}
	{:else if name && href !== undefined}
		<a class="sv-table__link" {href}>{@render text(column, item, value)}</a>
	{:else if name && onrowclick}
		<button type="button" class="sv-table__link" onclick={() => onrowclick(item)}
			>{@render text(column, item, value)}</button
		>
	{:else}
		{@render text(column, item, value)}
	{/if}
{/snippet}

<!-- The name of a row with a detail is the button that opens it under the row. -->
{#snippet disclosure(column: TableColumn<T>, item: T, value: unknown)}
	{@const rowOpen = isOpen(item)}
	<button
		type="button"
		class="sv-table__link sv-table__toggle"
		id="{rowId(item)}-name"
		aria-expanded={rowOpen}
		aria-controls={rowOpen ? `${rowId(item)}-detail` : undefined}
		onclick={() => toggleDetail(item)}
	>
		<svg class="sv-table__caret" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
		</svg>
		<span>{@render text(column, item, value)}</span>
	</button>
{/snippet}

{#snippet cells(item: T, href: string | undefined, pressed: boolean)}
	{#each columns as column, i (i)}
		<svelte:element
			this={column.rowHeader ? 'th' : 'td'}
			scope={column.rowHeader ? 'row' : undefined}
			role={stack ? (column.rowHeader ? 'rowheader' : 'cell') : undefined}
			class={[
				'sv-table__cell',
				`sv-table__cell--${aligns[i]}`,
				isFigure(column, item) && 'sv-table__cell--figure',
				column.wrap && 'sv-table__cell--wrap',
				column.stack && `sv-table__cell--${column.stack}`,
				column.pinned && 'sv-table__cell--pinned'
			]}
		>
			{@render content(column, item, href, i === naming && pressed)}
		</svelte:element>
	{/each}
{/snippet}

{#snippet nothing()}
	<tr role={stack ? 'row' : undefined}>
		<td class="sv-table__empty" colspan={columns.length} role={stack ? 'cell' : undefined}>
			{#if loading}
				{locale.t('loading')}
			{:else if empty}
				{@render empty()}
			{:else}
				{locale.t('noData')}
			{/if}
		</td>
	</tr>
{/snippet}

{#snippet text(column: TableColumn<T>, item: T, value: unknown)}
	{#if column.cell}
		{@render column.cell(item, column)}
	{:else if value == null}
		—
	{:else}
		{column.format ? column.format(value as never, item) : String(value)}
	{/if}
{/snippet}

<!-- A region that scrolls takes focus so the keyboard can scroll it (WCAG 2.1.1). -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
	bind:this={ref}
	{...rest}
	class={[
		'sv-table',
		sharedClasses(p, 'Table'),
		p.hover && 'sv-table--hover',
		loading && 'sv-table--loading',
		stack && `sv-table--stack-${stack}`,
		across && 'sv-table--across',
		className
	]}
	role={scrollable ? 'region' : rest.role}
	tabindex={scrollable ? 0 : rest.tabindex}
	aria-label={scrollable ? ariaLabel : undefined}
	aria-labelledby={scrollable
		? (ariaLabelledby ?? (caption ? `${id}-caption` : undefined))
		: undefined}
	style:--sv-table-box={detail && across ? `${boxSize}px` : undefined}
	{@attach watchOverflow}
>
	{#if loading}
		<div class="sv-table__progress" aria-hidden="true"></div>
	{/if}
	<table
		bind:this={table}
		class="sv-table__table"
		role={stack ? 'table' : undefined}
		style:--sv-table-primaries={stack ? primaries || undefined : undefined}
		aria-label={ariaLabel}
		aria-labelledby={ariaLabelledby ??
			(stack && caption && !ariaLabel ? `${id}-caption` : undefined)}
		aria-describedby={ariaDescribedby}
		aria-busy={loading || undefined}
	>
		{#if caption}
			<caption id="{id}-caption" class="sv-table__caption"><span>{caption}</span></caption>
		{/if}
		<!-- A table shown as blocks changes the display of its parts, which drops their roles in
		     some browsers, so it names them. -->
		<thead role={stack ? 'rowgroup' : undefined}>
			<tr role={stack ? 'row' : undefined}>
				<!-- Columns go by position: two with the same key get a warning, not a broken table. -->
				{#each columns as column, i (i)}
					{@const sorted = sortBy?.column === nameOf(column) ? sortBy.direction : undefined}
					<th
						scope="col"
						role={stack ? 'columnheader' : undefined}
						class={[
							'sv-table__head',
							column.sort && 'sv-table__head--sort',
							`sv-table__cell--${aligns[i]}`,
							column.pinned && 'sv-table__cell--pinned'
						]}
						style:inline-size={column.width}
						aria-sort={column.sort ? sorted : undefined}
					>
						{#if column.sort}
							<button type="button" class="sv-table__sort" onclick={() => toggle(column)}>
								<span class={column.hideLabel ? 'sv-visually-hidden' : undefined}
									>{column.label}</span
								>
								<svg
									class="sv-table__arrow"
									viewBox="0 0 24 24"
									fill="currentColor"
									aria-hidden="true"
								>
									<path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z" />
								</svg>
							</button>
						{:else}
							<span class={column.hideLabel ? 'sv-visually-hidden' : undefined}>{column.label}</span
							>
						{/if}
					</th>
				{/each}
			</tr>
		</thead>
		<!-- With a detail, each row and its detail are a group of their own, so they move as one. -->
		{#if detail}
			{#each rows as item (keyOf(item))}
				{@const attributes = rowAttributes?.(item)}
				{@const rowOpen = isOpen(item)}
				<tbody
					role={stack ? 'rowgroup' : undefined}
					animate:move={{ duration: rows.length > MOVING ? 0 : undefined }}
				>
					<tr
						{...attributes}
						class={[attributes?.class, 'sv-table__row--press', rowOpen && 'sv-table__row--open']}
						role={stack ? 'row' : undefined}
						{@attach press}
					>
						{@render cells(item, undefined, true)}
					</tr>
					{#if rowOpen}
						<tr class="sv-table__detail" role={stack ? 'row' : undefined}>
							<td
								id="{rowId(item)}-detail"
								class="sv-table__detail-cell"
								colspan={columns.length}
								role={stack ? 'cell' : undefined}
								{@attach reveal(keyOf(item))}
							>
								<div class="sv-table__detail-content">
									{@render detail(item, () => closeDetail(item))}
								</div>
							</td>
						</tr>
					{/if}
				</tbody>
			{:else}
				<tbody role={stack ? 'rowgroup' : undefined}>{@render nothing()}</tbody>
			{/each}
		{:else}
			<tbody role={stack ? 'rowgroup' : undefined}>
				{#each rows as item (keyOf(item))}
					{@const attributes = rowAttributes?.(item)}
					{@const href = rowHref?.(item)}
					{@const pressed = href !== undefined || onrowclick !== undefined}
					<tr
						{...attributes}
						class={[attributes?.class, pressed && 'sv-table__row--press']}
						role={stack ? 'row' : undefined}
						{@attach pressed && press}
						animate:move={{ duration: rows.length > MOVING ? 0 : undefined }}
					>
						{@render cells(item, href, pressed)}
					</tr>
				{:else}
					{@render nothing()}
				{/each}
			</tbody>
		{/if}
	</table>
</div>
