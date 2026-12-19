import type { HTMLAttributes } from 'svelte/elements';
import type { ElementProps } from '../../core/props/element.js';
import type { Orientation } from '../../core/props/types.js';

/**
 * A hairline between groups of content: an `<hr>`, which assistive technology reads as a separator.
 *
 * @example
 * <Divider />
 * <Divider orientation="vertical" />
 */
export type DividerProps = ElementProps<
	HTMLHRElement,
	HTMLAttributes<HTMLHRElement>,
	{
		/**
		 * `vertical` runs top to bottom, between items in a row, and stretches to the row's height.
		 * @default 'horizontal'
		 */
		orientation?: Orientation;
		/** @deprecated Renamed `orientation="vertical"`. */
		vertical?: never;
	}
>;
