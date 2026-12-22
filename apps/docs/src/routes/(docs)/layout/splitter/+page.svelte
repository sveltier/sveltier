<script lang="ts">
	import ApiTable from '#lib/docs/ApiTable.svelte';
	import Code from '#lib/docs/Code.svelte';
	import DocPage from '#lib/docs/DocPage.svelte';
	import SplitterDemo from '#lib/docs/splitter/SplitterDemo.svelte';
	import {
		splitterBounds,
		splitterRemember,
		splitterRows,
		splitterUsage
	} from '#lib/snippets/layout.js';
	import SPLITTER_PROPS from 'virtual:sveltier-api/SplitterProps';
</script>

<DocPage
	title="Splitter"
	lede="The line between two panes, dragged or moved with the arrow keys to resize one of them: a sidebar beside its content, a log under an editor."
>
	<h2 id="usage">Usage</h2>
	<p>
		A <code>Splitter</code> goes between two panes in a flex row. It holds one number, the size in
		pixels of the pane before it: bind <code>value</code> and give the pane that width. The other
		pane takes the rest of the row. The splitter lays nothing out itself, so the panes stay your own
		elements, and it takes a hairline of room, as a
		<code>Divider</code> does. Drag either line below, or focus one and press an arrow key.
	</p>
	<SplitterDemo />
	<Code title="+page.svelte" code={splitterUsage} />

	<h2 id="bounds">Bounds and steps</h2>
	<p>
		<code>min</code> and <code>max</code> are the smallest and the largest size of the pane, in
		pixels; a drag stops at them. An arrow key moves the line by <code>step</code>, 13px unless set,
		and five steps with Shift.
	</p>
	<p>
		<code>max</code> has no default: it is what keeps the other pane on screen. It may follow the
		room there is, such as the width of the row less what the other pane needs. When it falls under
		the size the pane has, <code>value</code> comes back inside the bounds, and the pane with it, so a
		size saved on a wide screen fits a narrow one.
	</p>
	<Code title="+page.svelte" code={splitterBounds} />

	<h2 id="rows">Rows, and the pane after the line</h2>
	<p>
		<code>orientation="horizontal"</code> lays the line between a pane and the one under it, in a
		flex column, and <code>value</code> is then a height. A splitter sizes the pane before it. With
		<code>reverse</code> it sizes the pane after it instead, so moving the line towards the start makes
		that pane larger: for an inspector at the end of a row, or a log at the bottom of a column.
	</p>
	<Code title="+page.svelte" code={splitterRows} />

	<h2 id="saving">Saving the size</h2>
	<p>
		<code>bind:value</code> follows a drag as it goes. <code>onchange</code> is called once the user
		lets go of the line, and after each key that moves it, with the new size: the place to save it.
		It is not called when <code>value</code> is set from code.
	</p>
	<Code title="Sidebar.svelte" code={splitterRemember} />

	<h2 id="accessibility">Keyboard and accessibility</h2>
	<p>
		The line follows the window splitter of the ARIA practices: a focusable
		<code>role="separator"</code> that reads out the pane's size with its bounds. <code>label</code>
		names what it sizes, and <code>aria-controls</code> with the pane's <code>id</code> links the
		two. With focus on a vertical splitter, the left and right arrows move the line; on a horizontal
		one, the up and down arrows do. <kbd>Home</kbd> makes the pane as small as <code>min</code> and
		<kbd>End</kbd> as large as <code>max</code>. On a right-to-left page the arrows still move the
		line the way they point. Collapsing a pane with <kbd>Enter</kbd>, which the practices also
		describe, is not built in: a pane that closes is yours to close, from <code>onkeydown</code>.
	</p>
	<p>
		The press area reaches 3px into each pane, and 12px under a finger, without taking room from
		them. A bar shows where the line is on hover, and takes the splitter's <code>color</code> with
		keyboard focus and during a drag. <code>disabled</code> keeps the line where it is, as a plain
		divider. Handlers of your own, such as <code>onpointerup</code>, are called before the
		splitter's. A pane that scrolls and holds nothing that takes focus needs
		<code>tabindex="0"</code>, so the keyboard can scroll it.
	</p>

	<h2 id="api">API</h2>
	<ApiTable label="Splitter props" rows={SPLITTER_PROPS} />
</DocPage>
