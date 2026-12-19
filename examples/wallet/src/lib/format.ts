import { CURRENCY } from './wallet.svelte.js';

/** Money as every Amount in the app writes it. */
export const money = { style: 'currency', currency: CURRENCY } as const;

/** Two initials for an Avatar: "Amira Haddad" → "AH". */
export function initials(name: string): string {
	return name
		.split(' ')
		.map((word) => word[0])
		.join('')
		.slice(0, 2);
}

const DAY = new Intl.DateTimeFormat('en', { weekday: 'long', day: 'numeric', month: 'long' });

/** A day as a heading reads it: "Friday, December 18". */
export function dayName(date: string): string {
	return DAY.format(new Date(`${date}T12:00:00`));
}
