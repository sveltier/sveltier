// Motion for the landing page, as attachments on its containers.

/**
 * Shows each `[data-reveal]` inside the node as it scrolls into view. Only what starts below the
 * fold waits; the page reads in full without JavaScript, and nothing on screen at load blinks.
 * `data-reveal="stagger"` brings the children in one after another instead. The motion itself
 * is in landing.css: a rise, or a fade alone under reduced motion.
 */
export function reveal(root: HTMLElement): (() => void) | void {
	if (typeof IntersectionObserver === 'undefined') return;
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				(entry.target as HTMLElement).dataset.revealed = '';
				observer.unobserve(entry.target);
			}
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	for (const target of root.querySelectorAll<HTMLElement>('[data-reveal]')) {
		if (target.getBoundingClientRect().top < innerHeight) continue;
		target.dataset.revealPending = '';
		observer.observe(target);
	}
	return () => observer.disconnect();
}

/**
 * A soft light under the pointer on the cards inside the node (`.landing-card`, the example
 * window): the card's `--spot-x` and `--spot-y` follow the pointer, once a frame.
 */
export function spotlight(root: HTMLElement): () => void {
	let frame = 0;
	function move(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;
		const card = (event.target as Element).closest<HTMLElement>('.landing-card, .examples__frame');
		if (!card) return;
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(() => {
			const box = card.getBoundingClientRect();
			card.style.setProperty('--spot-x', `${event.clientX - box.left}px`);
			card.style.setProperty('--spot-y', `${event.clientY - box.top}px`);
		});
	}
	root.addEventListener('pointermove', move, { passive: true });
	return () => {
		root.removeEventListener('pointermove', move);
		cancelAnimationFrame(frame);
	};
}
