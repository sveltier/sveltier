import type { HTMLAttributes } from 'svelte/elements';
import type { ElementProps } from '../../core/props/element.js';
import type { Color, Orientation } from '../../core/props/types.js';

/** The Splitter props that `DefaultsProvider` and `UIProvider` can set for a subtree. */
export interface SplitterDefaults {
	/**
	 * The colour of the line while it has focus or is dragged.
	 * @default 'primary'
	 */
	color: Color;
	/**
	 * Keeps the line where it is: it takes no focus, no keys and no drag.
	 * @default false
	 */
	disabled: boolean;
}

declare module '../../core/defaults/context.js' {
	interface ComponentDefaults {
		Splitter: SplitterDefaults;
	}
}

type SplitterOwnProps = Partial<SplitterDefaults> & {
	/**
	 * What the splitter sizes, as a screen reader names it: the pane before it, or the pane after
	 * it when `reverse`, such as `"Sidebar"`.
	 */
	label: string;
	/**
	 * The size of that pane in pixels, between `min` and `max`: its width beside a vertical
	 * splitter, its height above or under a horizontal one. Bindable; it follows a drag as it goes,
	 * and a size outside the bounds comes back inside them.
	 * @default min
	 */
	value?: number;
	/**
	 * Called with the size when the user lets go of the line or moves it with a key; not while it
	 * is dragged and not when `value` is set. The place to save the size.
	 */
	onchange?: (value: number) => void;
	/**
	 * The smallest size of the pane, in pixels.
	 * @default 0
	 */
	min?: number;
	/**
	 * The largest size of the pane, in pixels. It may follow the room there is, such as the width
	 * of the row less what the other pane needs.
	 */
	max: number;
	/**
	 * How far an arrow key moves the line, in pixels. With Shift it moves five times as far.
	 * @default 13
	 */
	step?: number;
	/**
	 * `vertical` runs top to bottom, between panes side by side; `horizontal` lies between a pane
	 * and the one under it.
	 * @default 'vertical'
	 */
	orientation?: Orientation;
	/**
	 * Sizes the pane after the line instead of the one before it, so moving the line towards the
	 * start makes the pane larger: for a panel at the end of a row or at the bottom of a column.
	 * @default false
	 */
	reverse?: boolean;
};

/**
 * The line between two panes, dragged or moved with the arrow keys to resize one of them: the
 * window splitter of the ARIA practices. It holds no layout: bind `value` and size the pane with
 * it. It takes a hairline of room in a flex row or column and stretches across it. `class` and
 * every other attribute go to the line, such as `aria-controls` with the pane's `id`.
 *
 * @example
 * <div style="display: flex">
 *   <nav id="sidebar" style:inline-size="{width}px" style:flex="none">…</nav>
 *   <Splitter label="Sidebar" aria-controls="sidebar" min={180} max={480} bind:value={width} />
 *   <main style:flex="1" style:min-inline-size="0">…</main>
 * </div>
 */
export type SplitterProps = ElementProps<
	HTMLDivElement,
	Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role'>,
	SplitterOwnProps
>;
