<script lang="ts">
	import { asset } from '$app/paths';
	import Code from '#lib/docs/Code.svelte';
	import DocPage from '#lib/docs/DocPage.svelte';

	interface Template {
		id: string;
		name: string;
		pack: string;
		summary: string;
		shows: string;
		/** The screenshot, in `static/templates`. */
		image: Parameters<typeof asset>[0];
		/** The file StackBlitz opens first. */
		file: string;
		/** The screenshot's size in CSS pixels, so the page keeps its place while it loads. */
		width: number;
		height: number;
		phone?: boolean;
	}

	const REPO = 'sveltier/sveltier';
	const TEMPLATES: Template[] = [
		{
			id: 'starter',
			image: 'templates/starter.webp',
			name: 'Starter',
			pack: 'Monolith',
			summary: 'The smallest real app: a frame with a drawer, an invoices page and settings.',
			shows:
				'AppLayout, Card, a Table that stacks on a phone, a Dialog with a validated Form, a toast with Undo, light and dark mode.',
			file: 'src/routes/+page.svelte',
			width: 1280,
			height: 800
		},
		{
			id: 'dashboard',
			image: 'templates/dashboard.webp',
			name: 'Dashboard',
			pack: 'Monolith',
			summary: 'A desktop-first markets dashboard with figures that move.',
			shows:
				'Amount and Delta in KPI cards, a Table that sorts and opens a row, Tabs, Chips as filters, a date range, a command palette on Ctrl+K, pagination.',
			file: 'src/routes/+page.svelte',
			width: 1280,
			height: 800
		},
		{
			id: 'wallet',
			image: 'templates/wallet.webp',
			name: 'Wallet',
			pack: 'Aurora',
			summary: 'A phone-first wallet with a send-money flow from recipient to receipt.',
			shows:
				'BottomNavigation, amounts masked at a tap, a Stepper, AmountInput, PinPad, Receipt, SecureMask, switches and a Slider.',
			file: 'src/routes/send/+page.svelte',
			width: 390,
			height: 844,
			phone: true
		},
		{
			id: 'checkout',
			image: 'templates/checkout.webp',
			name: 'Checkout',
			pack: 'Maison',
			summary: 'A one-page checkout: the order, the address, delivery, payment and a receipt.',
			shows:
				'A Form that checks as the customer goes, rules for a postcode and a card number, RadioGroup, NativeSelect, a NumberField per line, Ledger totals and a busy Button.',
			file: 'src/routes/+page.svelte',
			width: 1280,
			height: 800
		}
	];

	const stackblitz = (t: Template) =>
		`https://stackblitz.com/github/${REPO}/tree/main/examples/${t.id}?file=${encodeURIComponent(t.file)}`;
	const source = (t: Template) => `https://github.com/${REPO}/tree/main/examples/${t.id}`;
</script>

<DocPage
	title="Templates"
	lede="Four SvelteKit apps built on Sveltier, to start from or to read. Each opens in StackBlitz with nothing to install, or copies to your machine in one command."
>
	<p>
		Every template is a complete app with sample data in <code>src/lib</code>, an
		<code>AGENTS.md</code> that points your coding agent at the docs inside the package, and
		Playwright checks of its main flows, accessibility included, that run with
		<code>npm test</code>. Their READMEs list things to ask an agent to add, to see how far it gets
		on its own.
	</p>

	{#each TEMPLATES as template (template.id)}
		<section
			class="template"
			class:template--phone={template.phone}
			aria-labelledby="{template.id}-title"
		>
			<div class="template__shot" class:template__shot--phone={template.phone}>
				<img
					src={asset(template.image)}
					alt="The {template.name} template"
					width={template.width}
					height={template.height}
					loading="lazy"
					decoding="async"
				/>
			</div>
			<div class="template__text">
				<h2 id="{template.id}-title">{template.name}</h2>
				<p class="template__summary">{template.summary}</p>
				<p class="docs-dim">
					<strong>Shows</strong>
					{template.shows} On the {template.pack} theme pack.
				</p>
				<p class="template__links">
					<a href={stackblitz(template)} rel="external">Open in StackBlitz</a>
					<a href={source(template)} rel="external">Source on GitHub</a>
				</p>
				<Code
					lang="sh"
					code={`npx degit ${REPO}/examples/${template.id} my-app\ncd my-app\nnpm install\nnpm run dev`}
				/>
			</div>
		</section>
	{/each}
</DocPage>

<style>
	.template {
		display: grid;
		gap: var(--sv-space-21);
		margin-block-start: var(--sv-space-55);
	}
	/* A phone screenshot sits beside its text; a wide one takes the column. */
	@media (min-width: 36rem) {
		.template--phone {
			grid-template-columns: 15rem minmax(0, 1fr);
			align-items: start;
		}
	}
	.template__shot {
		overflow: hidden;
		border: var(--sv-hairline) solid var(--sv-color-border);
		border-radius: var(--sv-radius-lg);
		background: var(--sv-color-surface);
	}
	.template__shot--phone {
		justify-self: center;
		inline-size: min(100%, 15rem);
		border-radius: var(--sv-radius-xl);
	}
	.template__shot img {
		display: block;
		inline-size: 100%;
		block-size: auto;
	}
	.template__text {
		display: grid;
		gap: var(--sv-space-13);
		min-inline-size: 0;
	}
	.template__text h2 {
		margin: 0;
	}
	.template__text p {
		margin: 0;
	}
	.template__summary {
		font-size: var(--sv-text-lg);
	}
	.template__links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sv-space-21);
	}
</style>
