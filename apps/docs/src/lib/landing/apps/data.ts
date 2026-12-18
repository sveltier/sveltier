// Made-up data for the landing page's example apps: a product team's workspace, the same on every
// load.

export const PEOPLE = [
	{ value: 'ana', label: 'Ana Lima', initials: 'AL' },
	{ value: 'kofi', label: 'Kofi Mensah', initials: 'KM' },
	{ value: 'mei', label: 'Mei Chen', initials: 'MC' },
	{ value: 'jonas', label: 'Jonas Berg', initials: 'JB' },
	{ value: 'sara', label: 'Sara Haddad', initials: 'SH' }
] as const;
export type Person = (typeof PEOPLE)[number];

export const ROLES = [
	{ value: 'viewer', label: 'Viewer' },
	{ value: 'editor', label: 'Editor' },
	{ value: 'admin', label: 'Admin' }
] as const;

export interface Project {
	id: string;
	name: string;
	owner: Person;
	/** Share of the project's tasks that are done, 0 to 100. */
	progress: number;
	/** Visitors in the last seven days. */
	visitors: number;
	/** Visitors seven days before that. */
	before: number;
}

export const PROJECTS: readonly Project[] = [
	{
		id: 'web',
		name: 'Marketing site',
		owner: PEOPLE[0],
		progress: 82,
		visitors: 48210,
		before: 41980
	},
	{ id: 'app', name: 'Mobile app', owner: PEOPLE[1], progress: 64, visitors: 31877, before: 33410 },
	{
		id: 'docs',
		name: 'Help centre',
		owner: PEOPLE[2],
		progress: 91,
		visitors: 18440,
		before: 15120
	},
	{ id: 'api', name: 'Public API', owner: PEOPLE[3], progress: 47, visitors: 9612, before: 9188 },
	{ id: 'shop', name: 'Online store', owner: PEOPLE[4], progress: 30, visitors: 7305, before: 8020 }
];

/** A few visitors more or fewer, as live traffic would move. */
export function drift(project: Project): Project {
	return { ...project, visitors: project.visitors + Math.round((Math.random() - 0.35) * 24) };
}

export const ACTIVITY = [
	{ who: PEOPLE[2], what: 'published “Getting started” in Help centre', when: '2 min ago' },
	{ who: PEOPLE[0], what: 'merged “New pricing page” into Marketing site', when: '18 min ago' },
	{ who: PEOPLE[3], what: 'opened “Rate limits per key” in Public API', when: '1 h ago' },
	{ who: PEOPLE[1], what: 'shipped build 4.2 of Mobile app', when: '3 h ago' }
] as const;

export const SOURCES = [
	{ label: 'Search', share: 42 },
	{ label: 'Direct', share: 27 },
	{ label: 'Social', share: 18 },
	{ label: 'Email', share: 13 }
] as const;

export const STATUSES = ['Todo', 'In progress', 'Done'] as const;
export type Status = (typeof STATUSES)[number];

export const PRIORITIES = ['Low', 'Medium', 'High'] as const;
export type Priority = (typeof PRIORITIES)[number];

export interface Task {
	id: string;
	title: string;
	assignee: Person;
	status: Status;
	priority: Priority;
	due: string;
}

const TITLES = [
	'Write the launch announcement',
	'Fix the sign-up form on Safari',
	'Design the empty state for search',
	'Add dark mode to the emails',
	'Review the onboarding checklist',
	'Cache the pricing page',
	'Translate the help centre',
	'Rotate the API keys',
	'Plan the March webinar',
	'Clean up unused feature flags',
	'Draft the Q1 roadmap',
	'Test the new checkout'
];

// Twenty-four tasks over the next weeks.
export const TASKS: readonly Task[] = Array.from({ length: 24 }, (_, index) => ({
	id: `T-${120 + index}`,
	title: TITLES[index % TITLES.length]! + (index >= TITLES.length ? ' (follow-up)' : ''),
	assignee: PEOPLE[(index * 3) % PEOPLE.length]!,
	status: STATUSES[(index * 7) % 3]!,
	priority: PRIORITIES[(index * 5 + 1) % 3]!,
	due: `2027-01-${String(4 + ((index * 11) % 26)).padStart(2, '0')}`
}));
