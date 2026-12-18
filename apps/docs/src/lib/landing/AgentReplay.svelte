<script lang="ts">
	// A scripted replay of an agent building UI with Sveltier: the prompt types out, the steps tick
	// by, the source streams in and the real component appears behind fading skeleton bands. The
	// first type-check fails on a slip, the error lists the valid values, the agent fixes it.
	// Server-rendered finished; with motion allowed, CSS shows the start state until hydration.
	import { onMount } from 'svelte';
	import { Button, Icon, ProgressCircular, SegmentedControl, ThemeProvider } from '@sveltier/ui';
	import type { Mode } from '../site.js';
	import { EXAMPLES, type ExampleId } from './examples/index.js';
	import { highlight } from './highlight.js';
	import './replay.css';

	const DURATION = 12000;
	const PROMPT_END = 0.17;
	/** Start and end of each step, as fractions of the replay. */
	const STEPS: ReadonlyArray<readonly [number, number]> = [
		[0.17, 0.24],
		[0.24, 0.3],
		[0.3, 0.64],
		[0.64, 0.71],
		[0.71, 0.87],
		[0.87, 0.95]
	];
	const CODE = STEPS[2]!;
	/** The type error shows from the failed check until the fix is done. */
	const ERROR: readonly [number, number] = [STEPS[3]![1], STEPS[4]![1]];
	/** Equal bands, until the preview has been measured. */
	const FALLBACK_BANDS = 6;
	const CHECK = 'M3.5 12.6 5.3 10.8l4.1 4.1 9.3-9.3 1.8 1.8L9.4 18.5z';
	const REPLAY = 'M12 4V1L7 5.5 12 10V6.5a5.5 5.5 0 1 1-5.5 5.5H4.5A7.5 7.5 0 1 0 12 4.5z';

	const exampleOptions = EXAMPLES.map((item) => ({ value: item.id, label: item.label }));
	const modeOptions: Array<{ value: Mode; label: string }> = [
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' }
	];

	let exampleId = $state<ExampleId>('traffic');
	let mode = $state<Mode>('light');
	/** Position in the replay, 0 to 1. Finished on the server and under reduced motion. */
	let t = $state(1);
	let live = $state(false);
	let root: HTMLDivElement | undefined = $state();
	let codeView: HTMLPreElement | undefined = $state();
	let render: HTMLDivElement | undefined = $state();
	/** One skeleton band per block of the preview, so no band edge cuts through a line of text. */
	let bands = $state<Array<{ top: number; height: number }>>([]);

	const example = $derived(EXAMPLES.find((item) => item.id === exampleId) ?? EXAMPLES[0]!);
	const lines = $derived(highlight(example.source));
	const progress = (from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)));
	const typed = $derived(
		example.prompt.slice(0, Math.round(progress(0, PROMPT_END) * example.prompt.length))
	);
	const shown = $derived(
		t >= 1 ? lines.length : Math.ceil(progress(CODE[0], CODE[1]) * lines.length)
	);
	const bandCount = $derived(bands.length || FALLBACK_BANDS);
	const bandsOut = $derived(
		t >= CODE[1] ? bandCount : Math.floor(progress(CODE[0], CODE[1]) * bandCount)
	);
	const steps = $derived([
		{ active: 'Reading llms-full.txt', done: 'Read llms-full.txt: props of every component' },
		{ active: 'Choosing components', done: `Chose ${example.picks}` },
		{ active: `Writing ${example.file}`, done: `Wrote ${example.file}, ${lines.length} lines` },
		{ active: 'Type-checking', done: `svelte-check: 1 error, ${example.slip.wrote}` },
		{ active: 'Reading the error', done: `Fixed: ${example.slip.fix}, from the listed values` },
		{ active: 'Type-checking again', done: 'svelte-check: 0 errors' }
	]);
	const failing = $derived(t >= ERROR[0] && t < ERROR[1]);

	function stateOf(index: number): 'waiting' | 'active' | 'done' {
		const [from, to] = STEPS[index]!;
		return t >= to ? 'done' : t >= from ? 'active' : 'waiting';
	}

	let frame = 0;
	let started = 0;
	let elapsed = 0;
	let visible = true;
	let reduce = false;

	function tick(now: number) {
		t = Math.min(1, (elapsed + now - started) / DURATION);
		if (t < 1) frame = requestAnimationFrame(tick);
	}

	function play() {
		cancelAnimationFrame(frame);
		if (reduce) {
			t = 1;
			return;
		}
		elapsed = 0;
		t = 0;
		if (codeView) codeView.scrollTop = 0;
		if (visible) resume();
	}

	function pause() {
		if (t >= 1) return;
		cancelAnimationFrame(frame);
		elapsed += performance.now() - started;
	}

	function resume() {
		if (t >= 1 || reduce) return;
		started = performance.now();
		frame = requestAnimationFrame(tick);
	}

	/**
	 * Band edges sit halfway between the card's blocks: its header, each of its children, and each
	 * row of a list or part of tabs. Measured, since every design language sizes them differently.
	 */
	function measure() {
		const frameEl = render?.parentElement;
		const card = render?.firstElementChild;
		if (!frameEl || !card) return;
		const blocks: Element[] = [];
		for (const child of card.children) {
			if (child.matches('.sv-list, .sv-tabs')) blocks.push(...child.children);
			else blocks.push(child);
		}
		const rects = blocks
			.map((block) => block.getBoundingClientRect())
			.filter((rect) => rect.height);
		if (rects.length === 0) return;
		const box = frameEl.getBoundingClientRect();
		const edges = [0];
		for (let index = 1; index < rects.length; index++) {
			edges.push((rects[index - 1]!.bottom + rects[index]!.top) / 2 - box.top);
		}
		edges.push(box.height);
		bands = edges.slice(0, -1).map((top, index) => ({ top, height: edges[index + 1]! - top }));
	}

	// Re-measure when the example, the mode or the size changes (fonts, viewport).
	$effect(() => {
		void example.id;
		void mode;
		if (!render) return;
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(render);
		return () => observer.disconnect();
	});

	// Keep the newest line in view while the source streams in.
	$effect(() => {
		const count = shown;
		if (!codeView || t >= 1 || count === 0) return;
		const line = codeView.querySelectorAll<HTMLElement>('.replay__line')[count - 1];
		if (!line) return;
		const bottom = line.offsetTop + line.offsetHeight - codeView.clientHeight + 13;
		if (bottom > codeView.scrollTop) codeView.scrollTop = bottom;
	});

	onMount(() => {
		reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		live = true;
		const observer = new IntersectionObserver(
			([entry]) => {
				visible = entry?.isIntersecting ?? true;
				if (visible) resume();
				else pause();
			},
			{ threshold: 0.15 }
		);
		if (root) observer.observe(root);
		play();
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	});
</script>

<div class="replay" data-live={live || undefined} bind:this={root}>
	<div class="replay__bar">
		<span class="replay__dots" aria-hidden="true"><i></i><i></i><i></i></span>
		<span class="replay__title">Agent session</span>
		<span class="replay__tag">Scripted replay</span>
		<Button variant="text" size="sm" onclick={play}>
			{#snippet prepend()}<Icon path={REPLAY} />{/snippet}
			Replay
		</Button>
	</div>

	<div class="replay__examples">
		<SegmentedControl
			options={exampleOptions}
			bind:value={exampleId}
			onchange={play}
			size="sm"
			aria-label="Example"
		/>
	</div>

	<div class="replay__prompt">
		<span class="replay__who">You</span>
		<p>
			<span class="docs-visually-hidden">{example.prompt}</span>
			<span class="replay__ghost" aria-hidden="true">{example.prompt}</span>
			<span class="replay__typed" aria-hidden="true"
				>{typed}<span class="replay__caret" class:is-done={t >= PROMPT_END}></span></span
			>
		</p>
	</div>

	<ol class="replay__steps" aria-label="Agent steps">
		{#each steps as step, index (index)}
			{@const state = stateOf(index)}
			<li class="replay__step" data-state={state}>
				<span class="replay__step-icon">
					{#if state === 'active'}
						<ProgressCircular indeterminate size="xs" label={step.active} />
					{:else if state === 'done'}
						<Icon path={CHECK} />
					{/if}
				</span>
				<span>{state === 'done' ? step.done : step.active}</span>
			</li>
		{/each}
	</ol>

	<div class="replay__work">
		<div class="replay__code">
			<div class="replay__file" id="replay-file">{example.file}</div>
			<div class="replay__error" class:is-shown={failing} aria-hidden="true">
				<b>Error</b> in {example.file}: {example.slip.error}
			</div>
			<!-- Scrollable regions must be keyboard-reachable (WCAG 2.1.1). -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre bind:this={codeView} role="region" aria-labelledby="replay-file" tabindex="0"><code
					>{#each lines as line, index (index)}<span
							class="replay__line"
							class:is-in={index < shown}
							>{#each line as token, k (k)}<span class="tok-{token.kind}">{token.text}</span>{/each}
</span>{/each}</code
				></pre>
		</div>
		<div class="replay__preview">
			<ThemeProvider theme="monolith-{mode}" withBackground class="replay__frame">
				<div class="replay__render" bind:this={render}>
					{#key example.id}<example.component />{/key}
				</div>
				<div class="replay__bands" class:is-measured={bands.length > 0} aria-hidden="true">
					{#if bands.length > 0}
						{#each bands as band, index (index)}
							<span
								class="replay__band"
								class:is-out={index < bandsOut}
								style:top="{band.top}px"
								style:height="{band.height}px"
							></span>
						{/each}
					{:else}
						{#each { length: FALLBACK_BANDS }, index (index)}
							<span class="replay__band" class:is-out={index < bandsOut}></span>
						{/each}
					{/if}
				</div>
			</ThemeProvider>
		</div>
	</div>

	<div class="replay__controls">
		<SegmentedControl options={modeOptions} bind:value={mode} size="sm" aria-label="Preview mode" />
	</div>
</div>
