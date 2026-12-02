<script lang="ts">
	import ApiTable from '#lib/docs/ApiTable.svelte';
	import Code from '#lib/docs/Code.svelte';
	import DocPage from '#lib/docs/DocPage.svelte';
	import TabsDemo from '#lib/docs/tabs/TabsDemo.svelte';
	import { tabsFill, tabsLinks, tabsUsage } from '#lib/snippets/components.js';
	import TABS_PROPS from 'virtual:sveltier-api/TabsProps';
	import TABS_ITEM from 'virtual:sveltier-api/TabsItem';
</script>

<DocPage
	title="Tabs"
	lede="Sections of one page behind a row of tabs, showing one panel at a time."
>
	<h2 id="usage">Usage</h2>
	<p>
		Give the tabs as <code>items</code>, bind the <code>value</code>, and render the selected tab's
		content in the <code>panel</code> snippet, which receives that item. A long row of tabs scrolls.
		<code>grow</code> shares the width equally. Choosing a tab slides the underline over from the tab
		that was selected.
	</p>
	<p>
		<code>mark="background"</code> marks the selected tab with a wash of its colour behind it, in
		the corners of a control, on a list with no hairline, for tabs that read as a set of choices in
		a toolbar. The wash slides as the underline does. Set it once for the app with
		<code>{"defaults={{ Tabs: { mark: 'background' } }}"}</code> on the <code>UIProvider</code>.
	</p>
	<TabsDemo />
	<Code title="Account.svelte" code={tabsUsage} />

	<h2 id="fill">Filling a panel</h2>
	<p>
		With <code>fill</code>, the Tabs take the height they are given and the selected panel takes
		what the tab list leaves. The panel's last child stretches into it, so a Table there scrolls in
		its own box, under a header that stays, while filters above it stay put. Give the Tabs their
		height: <code>block-size</code> on a container, or <code>flex: 1</code> in a column.
	</p>
	<Code title="Markets.svelte" code={tabsFill} />

	<h2 id="links">Links between pages</h2>
	<p>
		Tabs that lead to other pages are links, not tabs. Give each item an <code>href</code> and the
		Tabs become a navigation: a <code>&lt;nav&gt;</code> named by <code>aria-label</code>, each link
		a stop in the tab order, and the one of <code>value</code> marked
		<code>aria-current="page"</code> under the same underline. Set <code>value</code> from the
		route; on a page that is none of the links', a <code>value</code> that matches no item marks none.
		There is no panel, as the page is the content.
	</p>
	<Code title="+layout.svelte" code={tabsLinks} />

	<h2 id="accessibility">Accessibility</h2>
	<ul>
		<li>
			The tabs are a <code>tablist</code> with one stop in the tab order. <kbd>←</kbd>
			<kbd>→</kbd>, <kbd>Home</kbd> and <kbd>End</kbd> move between tabs, skipping disabled ones.
		</li>
		<li>
			By default a tab is selected as soon as focus reaches it. With
			<code>activation="manual"</code>, <kbd>Enter</kbd> or <kbd>Space</kbd> selects it, for panels that
			take a while to show.
		</li>
		<li>
			The panel is labelled by its tab and takes focus itself, so its content is one <kbd>Tab</kbd>
			away. Name the tab list with <code>aria-label</code>.
		</li>
	</ul>

	<h2 id="api">API</h2>
	<ApiTable label="Tabs props" rows={TABS_PROPS} />
	<ApiTable label="TabsItem" rows={TABS_ITEM} />
</DocPage>
