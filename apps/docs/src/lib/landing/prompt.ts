/** The prompt to paste into your own coding agent, pointing it at the machine-readable docs. */
export function agentPrompt(docsUrl: string): string {
	return (
		`Read ${docsUrl} first. Then build a traffic card in Svelte 5 with Sveltier: ` +
		`this week's visitors, the change from last week, a period switcher and the top channels. ` +
		`Use Card, Chip, SegmentedControl and List, and only the shared props ` +
		`(variant, size, density, color, rounded) for styling.`
	);
}
