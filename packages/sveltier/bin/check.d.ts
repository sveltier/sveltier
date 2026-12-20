/** How much a finding matters: errors make the command exit with 1. */
export type Level = 'error' | 'warning' | 'hint';

/** One thing the check found, in a source file (file, line, column) or on a page (page, view). */
export interface Finding {
	level: Level;
	/** What was checked, such as `color-literal`, `overflow` or `axe image-alt`. */
	rule: string;
	/** What happened and what to do. */
	message: string;
	file?: string;
	line?: number;
	column?: number;
	page?: string;
	/** The mode and width the page showed it in, such as `dark 375`. */
	view?: string;
}

/** The spacing scale: `--sv-space-N` is N px at the default 16 px root. */
export const SPACE: number[];
/** The findings in the text of one .svelte (`svelte` true) or .css file, without the file name. */
export function checkFile(code: string, svelte: boolean): Omit<Finding, 'file'>[];
/** Every source finding of the app in `app`: its root layout and the files under src/. */
export function checkSource(app: string): Finding[];
/** The pages of a SvelteKit app that need no parameter, as paths. */
export function routes(app: string): string[];
/** The report as text: a count, then the findings grouped by file or page. */
export function format(findings: Finding[], extra?: { shots?: string[]; notes?: string[] }): string;
/** `npx sveltier check` with these arguments, in the app's folder. */
export function check(app: string, args: string[]): Promise<{ output: string; failed: boolean }>;
