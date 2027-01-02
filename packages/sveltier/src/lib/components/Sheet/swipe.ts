import type { Attachment } from 'svelte/attachments';
import { motion } from '../../primitives/motion/motion.js';

/** The part of the panel's height a finger drags it before letting go closes it: φ⁻². */
const FAR = 0.382;
/** The speed, in px/ms, that closes it however short the swipe: φ⁻² too. */
const FAST = 0.382;
/**
 * The speed is taken over this long, in ms, before the finger lets go: two touches alone may be
 * a frame or nothing apart, and a finger that rests first was not flicking.
 */
const RECENT = 100;

/**
 * Whether the finger that came down on `target` may move the panel. What has its own use for
 * the finger keeps it: content scrolled away from its start, a surface that turns touch
 * scrolling off to pan by itself, such as a map, and a layer opened over the sheet.
 */
function free(target: Element, panel: HTMLElement): boolean {
	for (let at: Element | null = target; at && at !== panel; at = at.parentElement) {
		if (at.scrollTop > 0 || at.matches('dialog, [popover]')) return false;
		if (getComputedStyle(at).touchAction === 'none') return false;
	}
	return true;
}

/**
 * Lets a finger pull a panel at the bottom edge down and off the screen: the panel follows it,
 * and goes on closing when let go far enough or fast enough, else it slides back. Touch events
 * and not pointer events, since only they can keep the browser from scrolling once the
 * direction of the finger is known.
 */
export function swipeDown(close: () => void): Attachment<HTMLElement> {
	return (panel) => {
		// Where the finger came down, until its direction shows; then where the drag began.
		let start: { x: number; y: number } | null = null;
		let dragging = false;
		let offset = 0;
		let trail: { y: number; time: number }[] = [];

		function down(event: TouchEvent) {
			const touch = event.touches[0];
			// A second finger is a pinch: what was dragged goes back.
			if (event.touches.length !== 1 || !touch) return back();
			if (panel.inert || !free(event.target as Element, panel)) return;
			start = { x: touch.clientX, y: touch.clientY };
		}

		function move(event: TouchEvent) {
			const touch = event.touches[0];
			if (!start || !touch) return;
			if (!dragging) {
				const x = touch.clientX - start.x;
				const y = touch.clientY - start.y;
				if (!x && !y) return;
				// Across, up, a scroll that has begun, or text being selected: not a swipe.
				if (y <= Math.abs(x) || !event.cancelable || !getSelection()?.isCollapsed) {
					start = null;
					return;
				}
				dragging = true;
				start.y = touch.clientY;
			}
			event.preventDefault();
			const time = event.timeStamp;
			trail = [...trail.filter((point) => time - point.time < RECENT), { y: touch.clientY, time }];
			offset = Math.max(0, touch.clientY - start.y);
			// `translate` and not `transform`, which the slide of the panel uses: the two add up, so
			// the slide out goes on from where the finger left the panel.
			panel.style.translate = `0 ${offset}px`;
		}

		function up(event: TouchEvent) {
			if (!dragging) {
				start = null;
				return;
			}
			const first = trail.find((point) => event.timeStamp - point.time < RECENT);
			const flicked = !!first && trail.at(-1)!.y - first.y > FAST * (event.timeStamp - first.time);
			if (!flicked && offset < panel.offsetHeight * FAR) return back();
			reset();
			close();
		}

		function reset() {
			start = null;
			dragging = false;
			trail = [];
		}

		function back() {
			if (dragging && offset) {
				// Not the theme's easing: one that overshoots would lift the panel off its edge.
				panel.animate([{ translate: `0 ${offset}px` }, { translate: '0 0' }], {
					duration: motion(panel).normal,
					easing: 'ease-out'
				});
			}
			panel.style.translate = '';
			reset();
		}

		// Opened again before it has gone, the panel is the same element: it goes back in place.
		const revived = new MutationObserver(() => {
			if (!panel.inert) panel.style.translate = '';
		});

		panel.addEventListener('touchstart', down, { passive: true });
		panel.addEventListener('touchmove', move, { passive: false });
		panel.addEventListener('touchend', up);
		panel.addEventListener('touchcancel', back);
		revived.observe(panel, { attributeFilter: ['inert'] });
		return () => {
			panel.removeEventListener('touchstart', down);
			panel.removeEventListener('touchmove', move);
			panel.removeEventListener('touchend', up);
			panel.removeEventListener('touchcancel', back);
			revived.disconnect();
		};
	};
}
