// The examples the agent replay builds. Each preview is the component itself and the code shown is its
// source, so the two cannot disagree.
import type { Component } from 'svelte';
import Deploy from './Deploy.svelte';
import deploySource from './Deploy.svelte?raw';
import Invite from './Invite.svelte';
import inviteSource from './Invite.svelte?raw';
import Traffic from './Traffic.svelte';
import trafficSource from './Traffic.svelte?raw';

export type ExampleId = 'traffic' | 'invite' | 'deploy';

export interface Example {
	id: ExampleId;
	/** Label in the example switcher. */
	label: string;
	/** File the agent writes. */
	file: string;
	/** What the person asks for. */
	prompt: string;
	/** Components the agent chooses, for the step list. */
	picks: string;
	component: Component;
	source: string;
	/**
	 * The slip the agent makes on its first try and the type error that names the fix: the
	 * literal unions list the valid values, so one read of the error is enough.
	 */
	slip: { wrote: string; error: string; fix: string };
}

const list = (values: readonly string[]) => values.map((value) => `"${value}"`).join(' | ');

export const EXAMPLES: readonly Example[] = [
	{
		id: 'traffic',
		label: 'Traffic',
		file: 'Traffic.svelte',
		prompt:
			'Build a traffic card: this week’s visitors, the change from last week, a period switcher and the top three channels. Make it feel premium.',
		picks: 'Card, Chip, SegmentedControl, List, Avatar',
		component: Traffic,
		source: trafficSource,
		slip: {
			wrote: 'color="green"',
			error: `Type '"green"' is not assignable to type ${list(['primary', 'success', 'warning', 'error', 'info', 'up', 'down', 'neutral'])}.`,
			fix: 'color="up"'
		}
	},
	{
		id: 'invite',
		label: 'Team invite',
		file: 'Invite.svelte',
		prompt:
			'Make a card to invite teammates: who is on the team with their roles, a note that invites expire, and a send button.',
		picks: 'Card, List, Avatar, Chip, Alert, Button',
		component: Invite,
		source: inviteSource,
		slip: {
			wrote: 'variant="outline"',
			error: `Type '"outline"' is not assignable to type ${list(['elevated', 'flat', 'tonal', 'outlined', 'text', 'plain'])}.`,
			fix: 'variant="outlined"'
		}
	},
	{
		id: 'deploy',
		label: 'Deploy',
		file: 'Deploy.svelte',
		prompt:
			'Show the production deployment: live status, rollout progress, the checks that passed, and buttons to promote or roll back.',
		picks: 'Card, Tabs, ProgressLinear, List, Icon, Alert',
		component: Deploy,
		source: deploySource,
		slip: {
			wrote: 'density="tight"',
			error: `Type '"tight"' is not assignable to type ${list(['dense', 'compact', 'default', 'comfortable'])}.`,
			fix: 'density="compact"'
		}
	}
];
