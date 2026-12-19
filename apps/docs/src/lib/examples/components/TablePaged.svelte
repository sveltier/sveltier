<script lang="ts">
	import { Pagination, sortItems, Table, type TableColumn, type TableSort } from '@sveltier/ui';

	type Order = { id: string; placed: Date; total: number };
	let { orders }: { orders: Order[] } = $props();

	const PAGE_SIZE = 20;
	const columns: TableColumn<Order>[] = [
		{ key: 'id', label: 'Order', rowHeader: true },
		{ key: 'placed', label: 'Placed', sort: true, format: (date) => date.toLocaleDateString() },
		{ key: 'total', label: 'Total', sort: true }
	];

	let sortBy = $state<TableSort | undefined>({ column: 'placed', direction: 'descending' });
	let page = $state(1);

	// The whole list in the Table's order, then the page of it.
	const sorted = $derived(sortItems(orders, columns, sortBy));
	const shown = $derived(sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE));
</script>

<Table caption="Orders" {columns} items={shown} bind:sortBy onsort={() => (page = 1)} />
<Pagination count={Math.ceil(orders.length / PAGE_SIZE)} bind:page />
