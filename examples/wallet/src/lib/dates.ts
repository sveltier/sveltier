/** Today in the user's time zone, as an ISO date: 'en-CA' writes dates as YYYY-MM-DD. */
export function today(): string {
	return new Date().toLocaleDateString('en-CA');
}
