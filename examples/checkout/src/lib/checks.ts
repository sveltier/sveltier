// Checks for the payment and address fields, as Sveltier `rules`: true, or the message to show.
// A real shop leaves the card to its payment provider's fields; these keep the demo honest.

/** The card number passes the Luhn checksum every card number carries. */
export function cardNumber(value: string): true | string {
	const digits = value.replace(/[\s-]/g, '');
	if (!/^\d{12,19}$/.test(digits)) return 'Enter the 12 to 19 digits on the card';
	let sum = 0;
	for (let i = 0; i < digits.length; i++) {
		let digit = Number(digits[digits.length - 1 - i]);
		if (i % 2 === 1) {
			digit *= 2;
			if (digit > 9) digit -= 9;
		}
		sum += digit;
	}
	return sum % 10 === 0 || 'This card number is not valid. Check the digits';
}

/** MM/YY, this month or later. */
export function expiry(value: string, now = new Date()): true | string {
	const match = /^(\d{2})\s*\/\s*(\d{2})$/.exec(value.trim());
	if (!match) return 'Write the date as MM/YY';
	const month = Number(match[1]);
	const year = 2000 + Number(match[2]);
	if (month < 1 || month > 12) return 'The month goes from 01 to 12';
	const thisMonth = now.getFullYear() * 12 + now.getMonth();
	return year * 12 + month - 1 >= thisMonth || 'This card has expired';
}

export function securityCode(value: string): true | string {
	return /^\d{3,4}$/.test(value.trim()) || 'Enter the 3 or 4 digits on the back';
}

export const COUNTRIES = [
	{ value: 'FR', label: 'France' },
	{ value: 'DE', label: 'Germany' },
	{ value: 'IT', label: 'Italy' },
	{ value: 'NL', label: 'Netherlands' },
	{ value: 'ES', label: 'Spain' }
] as const;

export type Country = (typeof COUNTRIES)[number]['value'];

const POSTCODES: Record<Country, { pattern: RegExp; example: string }> = {
	FR: { pattern: /^\d{5}$/, example: '75003' },
	DE: { pattern: /^\d{5}$/, example: '10115' },
	IT: { pattern: /^\d{5}$/, example: '20121' },
	NL: { pattern: /^\d{4}\s?[A-Z]{2}$/i, example: '1012 AB' },
	ES: { pattern: /^\d{5}$/, example: '28013' }
};

/** A postcode in the country's format. */
export function postcode(country: Country | null) {
	return (value: string): true | string => {
		if (!country) return true;
		const { pattern, example } = POSTCODES[country];
		return pattern.test(value.trim()) || `Write a postcode such as ${example}`;
	};
}
