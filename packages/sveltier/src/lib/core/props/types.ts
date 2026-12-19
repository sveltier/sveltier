// The shared prop vocabulary. Every component that has one of these props uses exactly
// these names and these values.

import type { IntentColor } from '../theme/types.js';

/**
 * How tightly a component packs its content. `default` is the baseline; `dense` is for
 * data-heavy screens, such as a terminal's tables.
 */
export const DENSITIES = ['dense', 'compact', 'default', 'comfortable'] as const;
export type Density = (typeof DENSITIES)[number];

/** Which way a component runs: in a row, or in a column. */
export const ORIENTATIONS = ['horizontal', 'vertical'] as const;
export type Orientation = (typeof ORIENTATIONS)[number];

/** Overall scale of a component. `md` is the baseline. */
export const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
export type Size = (typeof SIZES)[number];

/**
 * The space scale: Fibonacci steps named by their size in px at the default 16px root, as the
 * `--sv-space-*` tokens are (`21` is `--sv-space-21`, 1.3125rem).
 */
export const SPACES = [0, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144] as const;
export type Space = (typeof SPACES)[number];

/**
 * Visual weight: a raised surface, filled, tinted, outlined, text only, or no decoration at
 * all.
 */
export const VARIANTS = ['elevated', 'flat', 'tonal', 'outlined', 'text', 'plain'] as const;
export type Variant = (typeof VARIANTS)[number];

/**
 * Corner rounding. `true` keeps the theme's radius, `false` / `'none'` removes it,
 * `sm`–`xl` pick a theme radius, `'full'` makes a pill whatever the theme.
 */
export const ROUNDED = [true, false, 'none', 'sm', 'md', 'lg', 'xl', 'full'] as const;
// Literal props are read from a const list, so a type error lists the valid values instead of
// the alias name ("Type '"pill"' is not assignable to type 'boolean | "none" | …'").
export type Rounded = (typeof ROUNDED)[number];

/**
 * Custom colours added with `defineTheme()`. Register them here by declaration merging to
 * use them as a component's `color`:
 *
 * @example
 * declare module '@sveltier/ui' {
 *   interface CustomColors {
 *     brand: true;
 *   }
 * }
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- extended by declaration merging
export interface CustomColors {}

/**
 * A component's colour: an intent, `neutral` (the text colour, with the background as its
 * on-colour), or a custom colour registered in `CustomColors`. `on-<colour>` draws in the text
 * colour of that filled colour, for a component placed on it: a pattern or a button on a card
 * filled with `primary` takes `color="on-primary"`.
 */
// The conditional re-creates the union without its alias name, so a type error lists every
// colour, custom ones included, instead of saying only "Color".
export type Color =
	| IntentColor
	| 'neutral'
	| Extract<keyof CustomColors, string>
	| `on-${IntentColor | 'neutral' | Extract<keyof CustomColors, string>}` extends infer C
	? C
	: never;

/**
 * Props shared by every component that supports them.
 *
 * @example
 * <Button variant="tonal" color="success" size="lg" density="compact" rounded="full">Deposit</Button>
 */
export interface SharedProps {
	variant?: Variant;
	density?: Density;
	size?: Size;
	color?: Color;
	rounded?: Rounded;
	disabled?: boolean;
	loading?: boolean;
}
