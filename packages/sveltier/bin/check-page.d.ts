import type { Finding } from './check.js';

/** The widths each page is checked at: a phone and a desktop. */
export const WIDTHS: readonly [375, 1280];
/** The colour schemes each page is checked in. */
export const MODES: readonly ['light', 'dark'];
/** The Chromium of the Playwright the app's package.json lists, or undefined. */
export function appChromium(app: string): Promise<unknown>;
/** The source of axe-core when the app lists it, or @axe-core/playwright, or undefined. */
export function appAxe(app: string): string | undefined;
/** Checks each page of the running app and saves a screenshot of each view in `out`. */
export function checkPages(options: {
	url: string;
	pages: string[];
	chromium: unknown;
	axe?: string;
	out: string;
}): Promise<{ findings: Finding[]; shots: string[] }>;
