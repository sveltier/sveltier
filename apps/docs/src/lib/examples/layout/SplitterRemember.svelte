<script>
	import { onMount } from 'svelte';
	import { Splitter } from '@sveltier/ui';

	const KEY = 'projects-width';
	let width = $state(240);

	// Read once the page is shown: the server does not know the width this browser saved.
	onMount(() => {
		const saved = Number(localStorage.getItem(KEY));
		if (saved) width = saved;
	});
</script>

<!-- bind:value follows the drag; onchange is called once, when the line is let go. -->
<Splitter
	label="Projects"
	min={180}
	max={420}
	bind:value={width}
	onchange={(size) => localStorage.setItem(KEY, String(size))}
/>
