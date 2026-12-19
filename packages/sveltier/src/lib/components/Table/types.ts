import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { ElementProps } from '../../core/props/element.js';
import type { Color, Density, Size } from '../../core/props/types.js';

/** How a column lines up its header and its cells. */
export const TABLE_ALIGNS = ['start', 'center', 'end'] as const;
export type TableAlign = (typeof TABLE_ALIGNS)[number];

/**
 * The widths of its box below which a table shows each row as a block: the display breakpoints,
 * `sm` 600px, `md` 960px and `lg` 1280px.
 */
export const TABLE_STACKS = ['sm', 'md', 'lg'] as const;
export type TableStack = (typeof TABLE_STACKS)[number];

/**
 * Where a column goes in a table shown as blocks: `primary` on the first line, at the end, beside
 * the row's name; `secondary` under the name, without its label; `hidden` left out of sight,
 * still read by screen readers.
 */
export const TABLE_COLUMN_STACKS = ['primary', 'secondary', 'hidden'] as const;
export type TableColumnStack = (typeof TABLE_COLUMN_STACKS)[number];

/** The ways a table can be sorted, named as `aria-sort` names them. */
export const SORT_DIRECTIONS = ['ascending', 'descending'] as const;
export type SortDirection = (typeof SORT_DIRECTIONS)[number];

/** The column a table is sorted by, and which way. */
export interface TableSort {
	/** The `key` or `id` of the column. */
	column: string;
	/** `ascending`, smallest or earliest first, or `descending`. */
	direction: SortDirection;
}

/** The Table props that `DefaultsProvider` and `UIProvider` can set for a subtree. */
export interface TableDefaults {
	/**
	 * The colour of the current row and of the sort arrow.
	 * @default 'primary'
	 */
	color: Color;
	/**
	 * Row height and text size.
	 * @default 'md'
	 */
	size: Size;
	/**
	 * Multiplies the row height and the cell padding, never the text.
	 * @default 'default'
	 */
	density: Density;
	/**
	 * Tints the row under the pointer.
	 * @default false
	 */
	hover: boolean;
}

declare module '../../core/defaults/context.js' {
	interface ComponentDefaults {
		Table: TableDefaults;
	}
}

/** What every column takes, whatever it shows. */
export interface TableColumnBase<T> {
	/** The header's text, which also names the column's sort button. */
	label: string;
	/** Hides the header's text from sight, for a column of buttons; screen readers still read it. */
	hideLabel?: boolean;
	/**
	 * Lines up the header and the cells. Numbers line up at the end unless this says otherwise,
	 * read from the column's first value; a table that starts empty has none to read, so give its
	 * number columns `'end'`. The value counts, not its text: a number shown as words by `format`,
	 * such as a timestamp shown as a date, still lines up at the end, so give that column
	 * `'start'`.
	 */
	align?: TableAlign;
	/** A CSS width for the column, such as `'8rem'` or `'20%'`. */
	width?: string;
	/** Lets long text wrap; cells keep to one line otherwise. */
	wrap?: boolean;
	/**
	 * Makes the column's cells the headers of their rows (`<th scope="row">`), for the value that
	 * names a row, such as a symbol or a name.
	 */
	rowHeader?: boolean;
	/**
	 * Keeps the column at the start of the box while the table scrolls across, so a wide table
	 * on a narrow screen keeps the name of each row in view. One column per table; the usual one
	 * is the `rowHeader`.
	 */
	pinned?: boolean;
	/**
	 * Where the column goes when the table shows its rows as blocks (the table's `stack`):
	 * `'primary'` on the first line, at the end, beside the row's name, for the one or two figures
	 * that matter most, such as a price; `'secondary'` on a line under the name, without its
	 * label, such as a company's full name; `'hidden'` out of sight, for what a phone can do
	 * without. Every other column shows as its label and its value, one a line.
	 */
	stack?: TableColumnStack;
	/** @deprecated Renamed `stack: 'primary'`. */
	primary?: never;
	/**
	 * Lets the header sort the table. `true` compares the column's values: numbers, dates and
	 * text in the locale's order, empty values last. A function compares two items itself.
	 */
	sort?: boolean | ((a: T, b: T) => number);
	/**
	 * The cell's content, in place of its text. Receives the row's item and the column, so one
	 * snippet can serve columns built from data: `{#snippet rate(row, column)}`, reading
	 * `column.id`.
	 */
	cell?: Snippet<[item: T, column: TableColumn<T>]>;
}

/** A column that shows a property of the items, named by `key`. */
export type TableKeyColumn<T> = {
	[K in keyof T & string]: TableColumnBase<T> & {
		/** The property the column shows. It also names the column in `sortBy`. */
		key: K;
		id?: never;
		value?: never;
		/** The cell's text for a value that is there; a missing value shows a dash. */
		format?: (value: NonNullable<T[K]>, item: T) => string;
	};
}[keyof T & string];

/**
 * A column named by `id`: it shows a value computed from each item (`value`), or content of its
 * own (`cell`), such as a button.
 */
export type TableValueColumn<T> = TableColumnBase<T> & {
	/** Names the column, in `sortBy` too. */
	id: string;
	key?: never;
} & (
		| {
				/** Computes the value of the item's cell; the column sorts by it too. */
				value: (item: T) => unknown;
				/**
				 * The cell's text for a value that is there; a missing value shows a dash. Receives
				 * what `value` returned.
				 */
				// The value's type differs from one column to the next, and an array of columns
				// cannot carry it, so it is left open here.
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				format?: (value: any, item: T) => string;
		  }
		| { value?: never; format?: never; cell: Snippet<[item: T, column: TableColumn<T>]> }
	);

/**
 * One column of a Table: a property of the items, named by `key`; or, named by `id`, a value
 * computed from each item or content of its own.
 */
export type TableColumn<T> = TableKeyColumn<T> | TableValueColumn<T>;

/**
 * A table of items, one row each, in the columns you describe. Headers stay in view while it
 * scrolls, a `pinned` column stays in view while it scrolls across, numbers line up at the end,
 * and a column with `sort` sorts by its header. With `stack`, rows show as blocks on a narrow
 * box; with `rowHref` or `onrowclick`, a whole row is pressed; with `detail`, a row opens its
 * detail right under itself. Name it with `caption`, `aria-label` or `aria-labelledby`, which go
 * to the `<table>`.
 *
 * @example
 * <script lang="ts">
 * 	import { Table, type TableColumn } from '@sveltier/ui';
 * 	type Position = { symbol: string; quantity: number; price: number };
 * 	let { positions }: { positions: Position[] } = $props();
 * 	const columns: TableColumn<Position>[] = [
 * 		{ key: 'symbol', label: 'Symbol', rowHeader: true, pinned: true, sort: true },
 * 		{ key: 'quantity', label: 'Quantity', sort: true },
 * 		{ key: 'price', label: 'Price', format: (price) => price.toFixed(2) },
 * 		{ id: 'value', label: 'Value', value: (p) => p.quantity * p.price, sort: true }
 * 	];
 * </script>
 *
 * <Table caption="Positions" {columns} items={positions} itemKey="symbol" />
 *
 * <Table caption="Signals" {columns} items={signals} itemKey="id" bind:expanded={openSignal}>
 * 	{#snippet detail(signal, close)}
 * 		<p>{signal.reason}</p>
 * 		<Button onclick={close}>Done</Button>
 * 	{/snippet}
 * </Table>
 */
export type TableProps<T, K extends keyof T = keyof T> = ElementProps<
	HTMLDivElement,
	HTMLAttributes<HTMLDivElement>,
	Partial<TableDefaults> & {
		/** The rows, in order. */
		items: readonly T[];
		/** The columns, in order. */
		columns: readonly TableColumn<T>[];
		/**
		 * The property that tells items apart, so a row keeps its element when the items are
		 * replaced by fresh copies, as live data is. Without it, rows follow the items themselves.
		 */
		itemKey?: K;
		/**
		 * The column the rows are sorted by, and which way. Bindable. Clicking a header sorts
		 * ascending, then descending, then back to the order of `items`.
		 */
		sortBy?: TableSort;
		/** Called when a header changes the sort, with the new sort or `undefined`. */
		onsort?: (sortBy: TableSort | undefined) => void;
		/**
		 * Below this width of the table's box (`sm` 600px, `md` 960px, `lg` 1280px), each row
		 * shows as a block, for a phone or a narrow column: its `rowHeader` and the columns with
		 * `stack: 'primary'` on the first line, those with `'secondary'` under the name, every
		 * other column under them as its label and value but those with `'hidden'`, and the
		 * sortable headers as a row of buttons above. The box goes by its own width, so it must
		 * take the width of its container. Off when not given.
		 */
		stack?: TableStack;
		/** A visible title for the table, which also names it. */
		caption?: string;
		/**
		 * Shows that rows are on their way: a bar along the top, `aria-busy` on the table, and
		 * "Loading" in place of the empty state.
		 * @default false
		 */
		loading?: boolean;
		/** What the table shows when there are no items, in place of "No data". */
		empty?: Snippet;
		/**
		 * Attributes for an item's row: a class, data attributes, or `aria-current` for the row
		 * whose details show elsewhere, which the table marks in its colour.
		 */
		rowAttributes?: (item: T) => HTMLAttributes<HTMLTableRowElement>;
		/**
		 * The link of an item's row, or `undefined` for a row without one. The row's name (its
		 * `rowHeader` cell, or its first) becomes the link, and a press anywhere else on the row
		 * follows it, but on a link or button of a cell or at the end of a text selection: so a
		 * whole block of a stacked table is a link, as a list's row is. Keep links and buttons out
		 * of the name column's `cell`, which goes inside the link.
		 */
		rowHref?: (item: T) => string | undefined;
		/**
		 * Called with the item when its row is pressed. The row's name becomes a button, and a
		 * press anywhere else on the row presses it, as with `rowHref`, which wins for a row that
		 * has a link.
		 */
		onrowclick?: (item: T) => void;
		/**
		 * The detail of an item, shown right under its row, across the table, as tall as its
		 * content; on a stacked table, a block under the row's block. The row's name becomes a
		 * button that opens and closes it, and a press anywhere else on the row presses it, as
		 * with `onrowclick`, which it replaces. Receives the item and a function that closes the
		 * detail and gives the focus back to the row. Needs `itemKey`, which `expanded` holds.
		 */
		detail?: Snippet<[item: T, close: () => void]>;
		/**
		 * The `itemKey` value of the row whose `detail` is open, or `null` for none; with
		 * `multiple`, a list of them. Bindable.
		 * @default null
		 */
		expanded?: T[K] | null | T[K][];
		/** @deprecated Renamed `expanded`. */
		open?: never;
		/**
		 * Lets several rows be open at once, and `expanded` is then a list. One row opens at a time
		 * without it: opening one closes the other.
		 * @default false
		 */
		multiple?: boolean;
	}
>;
