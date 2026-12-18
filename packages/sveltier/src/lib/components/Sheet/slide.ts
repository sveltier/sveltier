import type { TransitionConfig } from 'svelte/transition';
import { easing, motion } from '../../primitives/motion/motion.js';
import type { SheetSide } from './types.js';

/**
 * How a panel against an edge comes in and goes: it slides the whole way from that edge, with
 * the theme's timing. It comes in over the slow duration (at most 500ms), as a large surface
 * does, and goes at the normal one. A curve that overshoots never lifts it off its edge. Start
 * and end follow the writing direction.
 */
export function slide(
	side: SheetSide
): (node: Element) => (options?: { direction?: 'in' | 'out' }) => TransitionConfig {
	return (node) =>
		({ direction } = {}) => {
			const timing = motion(node);
			const rtl = getComputedStyle(node).direction === 'rtl';
			const axis = side === 'top' || side === 'bottom' ? 'Y' : 'X';
			const sign = side === 'bottom' ? 1 : side === 'top' ? -1 : (side === 'end') !== rtl ? 1 : -1;
			return {
				duration: direction === 'out' ? timing.normal : Math.min(timing.slow, 500),
				easing: easing(timing.ease),
				css: (_, u) => `transform: translate${axis}(${sign * Math.max(u, 0) * 100}%)`
			};
		};
}
