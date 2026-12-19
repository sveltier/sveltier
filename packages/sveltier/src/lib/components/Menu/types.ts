import type { HTMLAttributes } from 'svelte/elements';
import type { Component, Snippet } from 'svelte';
import type { CloseReason, TriggerAttributes } from '../../core/overlay/types.js';
import type { ElementProps } from '../../core/props/element.js';
import type { Density, Size } from '../../core/props/types.js';
import type { Align, Side } from '../../primitives/anchored/anchored.js';

/** The Menu props that `DefaultsProvider` and `UIProvider` can set for a subtree. */
export interface MenuDefaults {
	/**
	 * The text and the rows: a row is a step lower than a control of the same size.
	 * @default 'md'
	 */
	size: Size;
	/**
	 * Multiplies the height and padding of the items, never the text.
	 * @default 'default'
	 */
	density: Density;
}

declare module '../../core/defaults/context.js' {
	interface ComponentDefaults {
		Menu: MenuDefaults;
	}
}

/** An item the user can choose. */
export interface MenuAction {
	/** What the item says; typing its first letters moves to it. */
	label: string;
	/** An identifier for `onselect` to tell the items apart. */
	value?: string;
	/**
	 * An icon before the label, drawn at the size and colour of the text: an SVG path on a
	 * 24×24 grid, as Material Design Icons export them (`mdiPencil`), or an icon component of any
	 * other set, such as `PencilSimple` from phosphor-svelte. The component renders with no props.
	 */
	// Any props: a component's props are checked the other way round, so a narrower type would
	// turn away icon sets whose props take every SVG attribute.
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	icon?: string | Component<any>;
	/** A keyboard shortcut shown at the end, such as `Ctrl+C`. Showing it does not bind it. */
	shortcut?: string;
	/** Shown but not chosen, and skipped by the arrow keys. */
	disabled?: boolean;
	/** In the error colour, for an action that deletes or cannot be undone. */
	danger?: boolean;
	/**
	 * Whether it is on, for an item that toggles a setting: set to `true` or `false`, the item is a
	 * `menuitemcheckbox` with a tick when on. The menu does not change it; set it from your state
	 * and update that in `onselect`.
	 * @example { label: 'Show volume', value: 'volume', checked: showVolume }
	 */
	checked?: boolean;
	/**
	 * One choice of several, a `menuitemradio`, ticked when `checked`. Its group is the items
	 * between two headings or separators: give them all `radio` and check one.
	 * @example { label: 'Two side by side', value: 'columns', radio: true, checked: layout === 'columns' }
	 */
	radio?: boolean;
	/**
	 * Makes the item a link to another page, `<a role="menuitem">`, so it can be opened in a new tab
	 * and preloaded as any link. Enter, Space or a click follows it, closes the menu and calls
	 * `onselect`; a click with Ctrl, Cmd or Shift, or with the middle button, is left to the
	 * browser, and the menu stays open. A link is not `checked` or `radio`: mark the page shown with
	 * `current`.
	 * @example { label: 'Markets', href: '/markets', current: page.url.pathname === '/markets' }
	 */
	href?: string;
	/** Where the link opens, as on `<a>`, such as `'_blank'` for a new tab. */
	target?: string;
	/** How the linked page relates to this one, as on `<a>`, such as `'external'`. */
	rel?: string;
	/**
	 * Marks the link to the page shown: `aria-current="page"`, with the tick of a checked item.
	 * @default false
	 */
	current?: boolean;
}

/** A line between groups of items. */
export interface MenuSeparator {
	/** Marks the entry as a separator. */
	separator: true;
}

/** A heading that names the items after it, up to the next heading or separator. */
export interface MenuHeading {
	/** The heading's text, which also names the group of items after it. */
	heading: string;
}

/** An entry of `items`: an action, a separator or a heading. */
export type MenuItem = MenuAction | MenuSeparator | MenuHeading;

/**
 * A list of actions that opens from a control, as the APG menu button pattern describes. Arrow
 * keys move through the items and wrap, Home and End jump to the ends, typing moves to the item
 * that starts with it, Enter and Space choose, Escape closes and gives focus back, and Tab closes
 * and moves on. `class`, `style`, `ref` and other attributes go to the menu. Items with `checked`
 * show whether they are on, and `radio` items are one choice of their group. Items with `href`
 * are links to other pages, the one shown marked `current`.
 *
 * @example
 * <Menu
 *   items={[
 *     { label: 'Rename', value: 'rename', shortcut: 'F2' },
 *     { separator: true },
 *     { label: 'Delete', value: 'delete', danger: true }
 *   ]}
 *   onselect={(item) => run(item.value)}
 * >
 *   {#snippet trigger(attributes)}<Button {...attributes}>Actions</Button>{/snippet}
 * </Menu>
 */
export type MenuProps = ElementProps<
	HTMLDivElement,
	Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'popover' | 'role'>,
	Partial<MenuDefaults> & {
		/** The entries, in order. */
		items: readonly MenuItem[];
		/** Called with the item the user chooses, after the menu has closed. */
		onselect?: (item: MenuAction) => void;
		/** The control that opens it. Spread the attributes it receives onto it. */
		trigger: Snippet<[TriggerAttributes]>;
		/**
		 * Whether it is open. Bindable; it sets this to `false` when it closes itself.
		 * @default false
		 */
		open?: boolean;
		/**
		 * The side of the control it opens on, moved to the opposite side when there is no room.
		 * @default 'bottom'
		 */
		side?: Side;
		/**
		 * Its alignment along that side.
		 * @default 'start'
		 */
		align?: Align;
		/** Called when it closes itself, with the reason; `'action'` after a choice. */
		onclose?: (reason: CloseReason) => void;
	}
>;
