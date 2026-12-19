import type { TableColumn, TableSort } from './types.js';

/**
 * Orders two cell values: numbers and big integers by size, dates by time, `false` before
 * `true`, and anything else as text in the collator's order. Values of different kinds compare
 * as text. Empty values are the caller's to place.
 */
export function compareValues(a: unknown, b: unknown, collator: Intl.Collator): number {
	if (
		(typeof a === 'number' || typeof a === 'bigint') &&
		(typeof b === 'number' || typeof b === 'bigint')
	) {
		return a < b ? -1 : a > b ? 1 : 0;
	}
	if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
	if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b);
	return collator.compare(String(a), String(b));
}

/**
 * The items in the order a Table shows them for `sortBy`: the column's own `sort` function if
 * it has one, otherwise its values, with numbers by size, dates by time and text in the
 * locale's order (numbers inside text by value), and empty values last in both directions.
 * Returns a new array, or `items` itself when nothing sorts. For an app that pages a long
 * list: sort the whole list with this, then give the Table the page.
 *
 * @example
 * const sorted = $derived(sortItems(orders, columns, sortBy));
 * const shown = $derived(sorted.slice(page * 20, page * 20 + 20));
 * // <Table {columns} items={shown} bind:sortBy />
 */
export function sortItems<T>(
	items: readonly T[],
	columns: readonly TableColumn<T>[],
	sortBy: TableSort | undefined,
	locale?: string
): readonly T[] {
	const column = sortBy && columns.find((c) => c.sort && (c.key ?? c.id) === sortBy.column);
	if (!column || !sortBy) return items;
	const sign = sortBy.direction === 'descending' ? -1 : 1;
	const { sort } = column;
	if (typeof sort === 'function') return [...items].sort((a, b) => sign * sort(a, b));
	const collator = new Intl.Collator(locale, { numeric: true });
	// A key column reads the item; an id column computes its value.
	const valueOf = (item: T): unknown =>
		column.key === undefined ? column.value?.(item) : item[column.key as keyof T];
	return [...items].sort((a, b) => {
		const x = valueOf(a);
		const y = valueOf(b);
		if (x == null || y == null) return x == null ? (y == null ? 0 : 1) : -1;
		return sign * compareValues(x, y, collator);
	});
}
