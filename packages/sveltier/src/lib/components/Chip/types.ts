import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { ElementProps } from '../../core/props/element.js';
import type { Color, Density, Rounded, Size, Variant } from '../../core/props/types.js';

/** The Chip props that `DefaultsProvider` and `UIProvider` can set for a subtree. */
export interface ChipDefaults {
	/**
	 * Visual weight. A filter chip (`selected` set) takes it while on, and `offVariant` while off.
	 * @default 'tonal'
	 */
	variant: Variant;
	/**
	 * The variant of a filter chip while off: an outline by default, so on and off read by shape
	 * and not only by a louder fill. `'text'` gives a quiet off state with no outline and no fill,
	 * for a row of many filters; the check still marks the ones that are on.
	 * @default 'outlined'
	 */
	offVariant: Variant;
	/**
	 * Height and text size.
	 * @default 'sm'
	 */
	size: Size;
	/**
	 * Multiplies the height and padding, never the text.
	 * @default 'default'
	 */
	density: Density;
	/**
	 * The colour the variant is painted with.
	 * @default 'neutral'
	 */
	color: Color;
	/**
	 * Corner rounding. `true` keeps the pill.
	 * @default true
	 */
	rounded: Rounded;
	/**
	 * A disabled chip cannot be pressed; a disabled link loses its `href`.
	 * @default false
	 */
	disabled: boolean;
}

declare module '../../core/defaults/context.js' {
	interface ComponentDefaults {
		Chip: ChipDefaults;
	}
}

/**
 * A compact label: a tag (optionally `closable`), a filter that toggles (`selected`), an
 * action (`onclick`) or a link (`href`).
 *
 * @example
 * <Chip>Equities</Chip>
 * <Chip bind:selected={showFilled}>Filled</Chip>
 * <Chip closable onclose={() => remove('EUR')} closeLabel="Remove Euro">EUR</Chip>
 */
export type ChipProps = ElementProps<
	HTMLSpanElement | HTMLButtonElement | HTMLAnchorElement,
	HTMLAttributes<HTMLSpanElement> & HTMLButtonAttributes & HTMLAnchorAttributes,
	Partial<ChipDefaults> & {
		/**
		 * Makes the chip a toggle button (`aria-pressed`) that flips it when pressed: a filter.
		 * Bindable. Off, it takes its `offVariant` (outlined); on, its `variant` and a check. A
		 * value passed one way is flipped by a press all the same; when the app decides, bind it
		 * through a getter and a setter, and the chip shows only what the getter returns:
		 * `bind:selected={() => status === 'fired', (on) => on && (status = 'fired')}`.
		 */
		selected?: boolean;
		/**
		 * Leaves out the check a filter chip shows while on, for a row where exactly one is on,
		 * such as Waiting / Fired / All: there the chip's fill already says which. The chip that is
		 * on keeps its `prepend`, if any. Keep its `variant` and `offVariant` apart, so on and off
		 * still differ by more than colour; screen readers hear the state from `aria-pressed`.
		 * @default false
		 */
		hideCheck?: boolean;
		/** Called with the new state when the user toggles a filter chip; not when `selected` is set. */
		onchange?: (selected: boolean) => void;
		/**
		 * Adds a button that removes the chip by calling `onclose`. Only for chips that are not
		 * themselves buttons or links.
		 * @default false
		 */
		closable?: boolean;
		/** The name of the close button, such as `Remove Euro`. Defaults to the locale's `close`. */
		closeLabel?: string;
		/** Called by the close button. */
		onclose?: () => void;
		/** Content before the label, usually an icon or an avatar. */
		prepend?: Snippet;
		/** Content after the label. */
		append?: Snippet;
		/** The label. */
		children?: Snippet;
	}
>;
