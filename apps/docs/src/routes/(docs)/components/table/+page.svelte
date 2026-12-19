<script lang="ts">
	import ApiTable from '#lib/docs/ApiTable.svelte';
	import Code from '#lib/docs/Code.svelte';
	import DocPage from '#lib/docs/DocPage.svelte';
	import TableDetail from '#lib/examples/components/TableDetail.svelte';
	import TableDemo from '#lib/docs/table/TableDemo.svelte';
	import TablePinnedDemo from '#lib/docs/table/TablePinnedDemo.svelte';
	import TableStackedDemo from '#lib/docs/table/TableStackedDemo.svelte';
	import {
		tableColumns,
		tableDense,
		tableDetail,
		tableEmpty,
		tableLive,
		tablePaged,
		tablePinned,
		tableRowLink,
		tableSharedCell,
		tableSort,
		tableStacked,
		tableUsage
	} from '#lib/snippets/components.js';
	import TABLE_KEY_COLUMN from 'virtual:sveltier-api/TableKeyColumn';
	import TABLE_VALUE_COLUMN from 'virtual:sveltier-api/TableValueColumn';
	import TABLE_SORT from 'virtual:sveltier-api/TableSort';
	import TABLE_PROPS from 'virtual:sveltier-api/TableProps';
</script>

<DocPage
	title="Table"
	lede="Items in rows and columns: a header that stays in view, numbers lined up at the end, and columns that sort from their header."
>
	<h2 id="usage">Usage</h2>
	<p>
		Give the rows as <code>items</code> and describe the <code>columns</code>. A column's
		<code>key</code> is a property of the items, so TypeScript checks it and the
		<code>format</code> function gets the value's own type. Name the table with a
		<code>caption</code> or <code>aria-label</code>.
	</p>
	<TableDemo />
	<Code title="Positions.svelte" code={tableUsage} />

	<h2 id="columns">Columns</h2>
	<p>
		A column shows a property of the items, named by <code>key</code>. A column named by
		<code>id</code> shows a <code>value</code> computed from each item, which it also sorts by, or
		content of its own in a <code>cell</code> snippet, such as a button. Any column can render its
		cells with <code>cell</code>, which receives the row's item and the column. One snippet can then
		serve columns built from data, one per venue say, by reading <code>column.id</code>.
	</p>
	<ul>
		<li>
			Numbers line up at the end, read from the column's first value; <code>align</code> says
			otherwise. A table that starts empty has nothing to read yet: give its number columns
			<code>align: 'end'</code>, so their headers stay put when the rows arrive. The value counts,
			not its text: a number that <code>format</code> shows as words, such as a timestamp shown as a
			date, still lines up at the end, so give its column <code>align: 'start'</code>. Figures are
			tabular, so digits stand in columns.
		</li>
		<li>
			A missing value (<code>null</code> or <code>undefined</code>) shows a dash, and
			<code>format</code> is only called for values that are there.
		</li>
		<li>
			Cells keep to one line; <code>wrap</code> lets a column of long text wrap.
			<code>width</code> sets a column's width.
		</li>
		<li>
			<code>rowHeader</code> makes a column's cells the headers of their rows, for the value that
			names a row. <code>hideLabel</code> keeps a header's text for screen readers only.
		</li>
	</ul>
	<Code title="OpenPositions.svelte" code={tableColumns} />
	<Code title="Funding.svelte" code={tableSharedCell} />

	<h2 id="sorting">Sorting</h2>
	<p>
		A column with <code>sort: true</code> sorts from its header: ascending, then descending, then
		back to the order of <code>items</code>. Numbers, dates and text compare as they should, text in
		the locale's order with numbers inside it read as numbers, and missing values go last either
		way. A function compares two items itself. Bind <code>sortBy</code> to start sorted or to keep
		the sort;
		<code>onsort</code> reports each change. When the order changes, by a header or by new data, the rows
		slide to their new places; a table of more than 89 rows jumps, so it sorts fast.
	</p>
	<Code title="Orders.svelte" code={tableSort} />
	<p>
		The Table sorts only the items it is given. To page a long list, sort the whole list with
		<code>sortItems(items, columns, sortBy)</code>, the same order the Table uses, then give the
		Table the page and bind <code>sortBy</code>:
	</p>
	<Code title="Orders.svelte" code={tablePaged} />

	<h2 id="live">Scrolling, live data and the current row</h2>
	<p>
		The table scrolls inside its own box. Give the box a <code>max-block-size</code> and the header
		stays at the top while the rows scroll under it. The box paints the surface colour so the header
		covers the rows; on another surface, set <code>--sv-table-background</code>.
	</p>
	<p>
		A table wider than its box scrolls across. A column with <code>pinned</code> stays at the start
		of the box while the others scroll under it, so on a narrow screen every row keeps its name in
		view: pin the <code>rowHeader</code>. A table pins one column. Once the table scrolls across, a
		line marks the pinned column's edge.
	</p>
	<TablePinnedDemo />
	<Code title="Venues.svelte" code={tablePinned} />
	<p>
		For items that arrive as fresh objects, as live data does, <code>itemKey</code> names the
		property that tells them apart, so each row keeps its element. <code>rowAttributes</code> adds
		attributes to an item's row; <code>aria-current</code> marks the row whose details show
		elsewhere, in the table's
		<code>color</code>.
	</p>
	<Code title="Watchlist.svelte" code={tableLive} />

	<h2 id="stacked">Rows as blocks on a narrow screen</h2>
	<p>
		Pinning keeps a wide table readable on a phone, but only a few columns show at once. With
		<code>stack</code>, a table whose box is narrower than a width, <code>'sm'</code> (600px),
		<code>'md'</code> (960px) or <code>'lg'</code> (1280px), shows each row as a block: the
		<code>rowHeader</code> shares its first line with the columns whose <code>stack</code> is
		<code>'primary'</code>, a figure each; the columns with <code>'secondary'</code> follow under
		the name, without their labels; those with <code>'hidden'</code> are left out of sight, still read
		by screen readers; every other column follows as its label and its value, and is left out for a row
		whose cell shows nothing. The sortable headers become a row of buttons above the blocks. The table
		goes by the width of its own box, not the window's, so it stacks in a narrow column of a wide screen
		too, and the server renders it right with no script.
	</p>
	<TableStackedDemo />
	<Code title="Positions.svelte" code={tableStacked} />
	<p>
		The box must take the width of its container, as a block does; in a flex row, give it a width or
		<code>flex: 1</code>. <code>rowAttributes</code> applies to the block, and the current row is
		marked as a whole. <code>pinned</code> has no effect on blocks.
	</p>

	<h2 id="row-press">Pressing a row</h2>
	<p>
		With <code>rowHref</code>, each row with a link shows its name, the <code>rowHeader</code> cell
		or the first, as that link, and a press anywhere else on the row follows it, keys and all, so a
		<kbd>Ctrl</kbd>, <kbd>Cmd</kbd> or middle press opens a new tab: a whole block of a stacked
		table is a link, as a list's row is. <code>onrowclick</code> makes the name a button and calls
		back with the item. A press on a link or button of a cell, or one that ends a text selection,
		stays with it. Return
		<code>undefined</code> from <code>rowHref</code> for a row without a link.
	</p>
	<Code title="Companies.svelte" code={tableRowLink} />
	<p>
		The name column's content goes inside the link, so keep links and buttons out of its
		<code>cell</code> snippet.
	</p>

	<h2 id="row-detail">A row's detail under it</h2>
	<p>
		With a <code>detail</code> snippet, a row opens its detail right under itself, across the table,
		as tall as its content: a reason, a form, a chart. On a stacked table it is a block under the
		row's block. The row's name becomes a button with a caret that opens and closes it, and a press
		anywhere else on the row presses it, as with <code>onrowclick</code>, which it replaces. The
		open row takes the wash of the table's <code>color</code>, and its detail sits on a raised
		surface. Opening it scrolls it into view.
	</p>
	<p>
		The snippet receives the item and <code>close</code>, which closes the detail and gives the
		focus back to the row's button. <code>expanded</code> holds the <code>itemKey</code> value of
		the open row, or <code>null</code>, so the row stays open while the table sorts and while fresh
		copies of the items arrive; bind it to open a row from elsewhere. One row opens at a time; with
		<code>multiple</code>, any number do, and <code>expanded</code> is a list.
	</p>
	<div class="docs-demo"><TableDetail /></div>
	<Code title="Signals.svelte" code={tableDetail} />

	<h2 id="row-height">Row height</h2>
	<p>
		A row is a control of the table's <code>size</code> tall, times its <code>density</code>; the
		text follows the size and never the density. <code>size="xs"</code> with
		<code>density="dense"</code> gives rows about 20px tall at a 16px root, for a terminal's tables;
		<code>md</code> and <code>default</code>, about 42px, is the baseline. Set them on a
		<code>DefaultsProvider</code> to make a whole screen dense.
	</p>
	<Code title="Trades.svelte" code={tableDense} />

	<h2 id="empty">Empty and loading</h2>
	<p>
		With no items the table says <q>No data</q>, from the locale's <code>noData</code> message, or
		what the <code>empty</code> snippet says. <code>loading</code> runs a bar along the top, marks
		the table busy and says <q>Loading</q> in place of the empty state.
	</p>
	<Code title="Payments.svelte" code={tableEmpty} />

	<h2 id="accessibility">Accessibility</h2>
	<ul>
		<li>
			It is a native <code>&lt;table&gt;</code>: headers have <code>scope="col"</code>, and
			<code>rowHeader</code> cells <code>scope="row"</code>, so screen readers announce a cell with
			its headers. Without a <code>caption</code>, <code>aria-label</code> or
			<code>aria-labelledby</code>, development builds warn.
		</li>
		<li>
			A sortable header is a button, reached with <kbd>Tab</kbd> and pressed with <kbd>Enter</kbd>
			or
			<kbd>Space</kbd>. The sorted column has <code>aria-sort</code>, so the direction is announced;
			the arrow is decoration.
		</li>
		<li>
			When the table overflows its box, the box becomes a region named like the table, with a place
			in the tab order, so the keyboard can scroll it. A table that fits adds no tab stop.
		</li>
		<li>
			Shown as blocks, the table keeps its roles, set on every part, so it is still read as a table;
			the label beside each value is for the eye only, as the header already names the cell.
		</li>
		<li>
			A row that is pressed has one link or button, its name, in the tab order and named by it; the
			press on the rest of the row is a larger target for the pointer, not another stop for the
			keyboard.
		</li>
		<li>
			A row with a detail names it by its button, which has <code>aria-expanded</code> and, while
			open, <code>aria-controls</code> pointing at the detail. <kbd>Enter</kbd> or
			<kbd>Space</kbd> opens and closes it, and <code>close</code> brings the focus back to it.
		</li>
		<li>The loading bar is hidden from assistive technology; the table's busy state is not.</li>
	</ul>

	<h2 id="api">API</h2>
	<ApiTable label="Table props" rows={TABLE_PROPS} />
	<p>
		A column is a <code>TableColumn</code>: a key column, which shows a property of the items, or an
		id column, which computes its <code>value</code> or draws its <code>cell</code>. Both take a
		<code>label</code> and the same options.
	</p>
	<ApiTable label="TableKeyColumn" rows={TABLE_KEY_COLUMN} />
	<ApiTable label="TableValueColumn" rows={TABLE_VALUE_COLUMN} />
	<ApiTable label="TableSort" rows={TABLE_SORT} />
</DocPage>
