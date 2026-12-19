import { mdiCog, mdiCreditCardOutline, mdiHomeOutline, mdiSend } from '@mdi/js';

// The app's destinations: along the bottom on a phone, across the bar on a wide screen.
export const PAGES = [
	{ label: 'Home', href: '/', icon: mdiHomeOutline },
	{ label: 'Send', href: '/send', icon: mdiSend },
	{ label: 'Cards', href: '/cards', icon: mdiCreditCardOutline },
	{ label: 'Settings', href: '/settings', icon: mdiCog }
] as const;
