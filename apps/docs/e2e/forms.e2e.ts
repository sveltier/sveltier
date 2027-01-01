import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** Opens a page and waits until it has hydrated: the root theme is applied after mount. */
async function open(page: Page, path: string) {
	await page.goto(path);
	await expect(page.locator('html')).toHaveAttribute('data-sv-theme', /.+/);
}

// The form demos, driven like a user would, in every engine.

test('a text field shows its message when the user leaves it, and clears it once fixed', async ({
	page
}) => {
	await open(page, '/forms/text-field');
	const email = page.getByRole('textbox', { name: 'Email' });
	await email.fill('ada');
	await expect(email).toHaveAccessibleDescription('Invitations go to this address');
	await email.press('Tab');
	await expect(page.getByLabel('Password')).toBeFocused();
	await expect(email).toHaveAccessibleDescription('Enter a valid email address');
	await expect(email).toHaveAttribute('aria-invalid', 'true');
	await email.fill('ada@example.com');
	await expect(email).toHaveAccessibleDescription('Invitations go to this address');
	await expect(email).not.toHaveAttribute('aria-invalid');
});

test('a rule speaks after the constraints, with its own words', async ({ page }) => {
	await open(page, '/forms/text-field');
	const password = page.getByLabel('Password');
	await password.fill('short');
	// The reveal button is inside the field, so moving to it is not leaving the field.
	await password.press('Tab');
	await expect(page.getByRole('button', { name: 'Show' })).toBeFocused();
	await expect(password).toHaveAccessibleDescription('At least 8 characters, with a digit');
	await page.keyboard.press('Tab');
	await expect(password).toHaveAccessibleDescription('Enter at least 8 characters');
	await password.fill('long enough');
	await expect(password).toHaveAccessibleDescription('Include at least one digit');
	await password.fill('long enough 1');
	await expect(password).toHaveAccessibleDescription('At least 8 characters, with a digit');
});

test('a server answer shows at once and clears when the user types', async ({ page }) => {
	await open(page, '/forms/text-field');
	const username = page.getByRole('textbox', { name: 'Username' });
	await username.fill('ada');
	await page.getByRole('button', { name: 'Check' }).click();
	await expect(username).toHaveAccessibleDescription('“ada” is taken');
	await username.fill('ada_lovelace');
	await expect(username).toHaveAccessibleDescription(/^Lowercase letters/);
});

test('the field variants are typed and listed in the API table', async ({ page }) => {
	await open(page, '/forms/text-field');
	const table = page.getByRole('region', { name: 'TextField props' });
	await expect(table.getByRole('row').filter({ hasText: /^variant/ })).toContainText(
		"'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'"
	);
	await expect(table.getByRole('row').filter({ hasText: /^ref/ })).toContainText(
		'HTMLInputElement | null'
	);
});

test('a field labels and describes a control of your own', async ({ page }) => {
	await open(page, '/forms/field');
	const date = page.getByLabel('Start date');
	await expect(date).toHaveAttribute('type', 'date');
	await expect(date).toHaveAccessibleDescription('The first reminder goes out on this day');
	await expect(date).toHaveJSProperty('required', true);
});

test('a form stops an invalid submission and focuses the first problem', async ({ page }) => {
	await open(page, '/forms/form');
	const email = page.getByRole('textbox', { name: 'Email' });
	await email.fill('ada');
	await page.getByRole('button', { name: 'Create account' }).click();
	await expect(email).toBeFocused();
	await expect(email).toHaveAccessibleDescription('Enter a valid email address');
	await expect(page.getByLabel('Password')).toHaveAccessibleDescription('Required');
});

test('a valid form submits, and the server answer shows on its field', async ({ page }) => {
	await open(page, '/forms/form');
	const email = page.getByRole('textbox', { name: 'Email' });
	await email.fill('ada@example.com');
	await page.getByLabel('Password').fill('correct horse');
	await page.getByRole('button', { name: 'Create account' }).click();
	await expect(email).toHaveAccessibleDescription('An account with this email already exists');
	await email.fill('grace@example.com');
	await page.getByRole('button', { name: 'Create account' }).click();
	await expect(page.getByText('Account created for grace@example.com.')).toBeVisible();
});

test('a textarea grows with its text', async ({ page }) => {
	await open(page, '/forms/textarea');
	const note = page.getByRole('textbox', { name: 'Note to the team' });
	const start = (await note.boundingBox())!.height;
	await note.fill('One\nTwo\nThree\nFour');
	await expect.poll(async () => (await note.boundingBox())!.height).toBeGreaterThan(start);
	await expect(page.getByText('18 / 280 characters in the note.')).toBeVisible();
});

test('a number field reads the locale format and steps with the keys', async ({ page }) => {
	await open(page, '/forms/number-field');
	const amount = page.getByRole('spinbutton', { name: 'Amount' });
	await amount.fill('1234.5');
	await amount.press('Tab');
	await expect(amount).toHaveValue('1,234.50');
	await expect(page.getByText('amount = 1234.5')).toBeVisible();
	const quantity = page.getByRole('spinbutton', { name: 'Quantity' });
	await quantity.focus();
	await quantity.press('ArrowUp');
	await expect(quantity).toHaveValue('2');
	await quantity.press('End');
	await expect(quantity).toHaveValue('99');
});

test('a native select keeps the type of its values', async ({ page }) => {
	await open(page, '/forms/native-select');
	await page.getByRole('combobox', { name: 'Repeat' }).selectOption({ label: 'Every year' });
	await expect(page.getByText('days = 365')).toBeVisible();
	const country = page.getByRole('combobox', { name: 'Country' });
	await expect(page.getByText('country = null')).toBeVisible();
	await country.selectOption({ label: 'Vietnam' });
	await expect(page.getByText('country = "vn"')).toBeVisible();
});

test('a select-all checkbox shows a dash for part of its list and checks it all', async ({
	page
}) => {
	await open(page, '/forms/checkbox');
	const all = page.getByRole('checkbox', { name: 'All documents' });
	const dashed = () => all.evaluate((input: HTMLInputElement) => input.indeterminate);
	expect(await dashed()).toBe(true);
	await all.click();
	await expect(page.getByRole('checkbox', { name: 'Meeting notes' })).toBeChecked();
	await expect(page.getByText('chosen = ["Reports","Meeting notes","Contracts"]')).toBeVisible();
	await page.getByRole('checkbox', { name: 'Reports' }).click();
	expect(await dashed()).toBe(true);
	await expect(all).not.toBeChecked();
});

test('a radio group keeps number values and moves the choice with the arrow keys', async ({
	page
}) => {
	await open(page, '/forms/radio-group');
	await expect(page.getByText('days = null')).toBeVisible();
	const daily = page.getByRole('radio', { name: 'Every day' });
	await daily.check();
	await expect(page.getByText('days = 1')).toBeVisible();
	await daily.press('ArrowDown');
	await expect(page.getByRole('radio', { name: 'Every Monday' })).toBeChecked();
	await expect(page.getByText('days = 7')).toBeVisible();
	await expect(page.getByRole('radiogroup', { name: 'Export format' })).toBeVisible();
});

test('a one-time code takes a pasted code cleaned, and shows the server refusing it', async ({
	page
}) => {
	await open(page, '/forms/otp-input');
	const code = page.getByRole('textbox', { name: 'Verification code' });
	await expect(code).toHaveAttribute('autocomplete', 'one-time-code');
	await code.fill('482-913');
	await expect(page.getByText('code = "482913"')).toBeVisible();
	await code.fill('000000');
	await expect(code).toHaveAccessibleDescription(/This code is not valid/);
	await code.press('Backspace');
	await expect(page.getByText('code = "00000"')).toBeVisible();
	await expect(code).toHaveAccessibleDescription('Sent to •••• 4821');
});

test('a slider reads labelled ticks as words, and checks its rule when let go', async ({
	page
}) => {
	await open(page, '/forms/slider');
	const quality = page.getByRole('slider', { name: 'Image quality' });
	await expect(quality).toHaveAttribute('aria-valuetext', 'Balanced');
	await quality.focus();
	await page.keyboard.press('ArrowRight');
	await expect(quality).toHaveAttribute('aria-valuetext', 'Sharp');
	await expect(page.getByText('quality = 100')).toBeVisible();
	const focus = page.getByRole('slider', { name: 'Time on projects' });
	await focus.focus();
	await page.keyboard.press('End');
	await expect(focus).toHaveAttribute('aria-valuetext', '100%');
	await expect(focus).toHaveAccessibleDescription('Keep it at 80% or under');
});

test('a switch is announced as one and toggles with Space', async ({ page }) => {
	await open(page, '/forms/switch');
	const biometrics = page.getByRole('switch', { name: 'Sign in with biometrics' });
	await biometrics.focus();
	await page.keyboard.press('Space');
	await expect(biometrics).toBeChecked();
	await expect(page.getByText('biometrics = true')).toBeVisible();
	await expect(page.getByRole('switch', { name: 'Weekly summary' })).toBeDisabled();
});

test('a checkbox whose label holds a link is named by the whole label', async ({ page }) => {
	await open(page, '/forms/checkbox');
	const licence = page.getByRole('checkbox', { name: 'I accept the licence terms' });
	// The start of the label, away from the link, which would navigate instead.
	await page
		.locator('.docs-demo')
		.getByText('I accept the')
		.click({ position: { x: 4, y: 4 } });
	await expect(licence).toBeChecked();
	await expect(page.getByRole('link', { name: 'licence terms' })).toHaveAttribute(
		'href',
		/LICENSE$/
	);
});

// Calendar is on its own demo page, outside the gallery's date-independent snapshots.
for (const colorScheme of ['light', 'dark'] as const) {
	test(`the calendar marks the chosen day in ${colorScheme} forced colours`, async ({ page }) => {
		await page.emulateMedia({ forcedColors: 'active', colorScheme, reducedMotion: 'reduce' });
		test.skip(
			!(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)),
			'This engine cannot emulate forced colours'
		);
		await page.clock.setFixedTime(new Date('2026-10-28T12:00:00Z'));
		await open(page, '/forms/calendar');
		const grid = page.getByRole('grid', { name: 'October 2026' });
		const nextMonth = page.getByRole('button', { name: 'Next month' });
		const chosen = grid.getByRole('gridcell', { selected: true });
		await expect(chosen).toHaveText('26');
		await page.evaluate(() => document.fonts.ready);

		// Keep focus off the grid in both captures so the focus ring cannot pass the test.
		await nextMonth.focus();
		const before = await grid.screenshot();
		await page.keyboard.press('Tab');
		await page.keyboard.press('ArrowRight');
		await page.keyboard.press('Enter');
		await page.keyboard.press('Shift+Tab');
		await expect(nextMonth).toBeFocused();
		await expect(chosen).toHaveText('27');
		expect(before.equals(await grid.screenshot())).toBe(false);
		// Chromium can paint a backplate behind the number in the same colour as the text.
		if (await page.evaluate(() => CSS.supports('forced-color-adjust', 'none'))) {
			await expect(chosen.getByRole('button')).toHaveCSS('forced-color-adjust', 'none');
		}

		// In some forced palettes, HighlightText on Highlight is below 4.5:1.
		const contrast = await new AxeBuilder({ page })
			.include('[role="gridcell"][aria-selected="true"] button')
			.withRules(['color-contrast'])
			.analyze();
		expect(contrast.violations).toEqual([]);
		expect(contrast.passes).toHaveLength(1);

		const today = grid.locator('button[aria-current="date"]');
		await expect(today).toHaveCSS('border-top-style', 'solid');

		const monday = grid.getByRole('button', { name: 'Monday, October 26, 2026' });
		await monday.hover();
		const edge = await monday.evaluate((day) => getComputedStyle(day, '::before').borderStyle);
		expect(edge).toBe('dashed');
	});
}

test('a date picker reads a typed date, and chooses one in its calendar', async ({ page }) => {
	await open(page, '/forms/date-picker');
	const field = page.getByRole('textbox', { name: 'Appointment' });
	await expect(field).toHaveValue('10/26/2026');
	await field.fill('2026-10-27');
	await field.press('Tab');
	await expect(field).toHaveValue('10/27/2026');
	await page.getByRole('button', { name: 'Choose a date' }).click();
	await expect(page.getByRole('grid', { name: 'October 2026' })).toBeVisible();
	await expect(page.getByRole('button', { name: 'Tuesday, October 27, 2026' })).toBeFocused();
	await page.keyboard.press('ArrowRight');
	await page.keyboard.press('Enter');
	await expect(field).toHaveValue('10/28/2026');
	await expect(field).toBeFocused();
	await expect(page.getByText('value: 2026-10-28')).toBeVisible();
});

test('a time field reads a typed time, and steps by its step', async ({ page }) => {
	await open(page, '/forms/time-field');
	const field = page.getByRole('spinbutton', { name: 'Visit at' });
	await expect(field).toHaveValue('09:30 AM');
	await field.fill('2:15 pm');
	await field.press('Tab');
	await expect(field).toHaveValue('02:15 PM');
	await expect(page.getByText('value: 14:15')).toBeVisible();
	await field.focus();
	await page.keyboard.press('ArrowUp');
	await expect(field).toHaveValue('02:30 PM');
	await expect(page.getByText('value: 14:30')).toBeVisible();
});

test('a date-time field sets its value once the date and the time are there', async ({ page }) => {
	await open(page, '/forms/date-time-field');
	const date = page.getByRole('textbox', { name: 'Ends Date' });
	const time = page.getByRole('spinbutton', { name: 'Ends Time' });
	await date.fill('10/27/2026');
	await expect(page.getByText('ends: null')).toBeVisible();
	await time.fill('16:00');
	await time.press('Tab');
	await expect(time).toHaveValue('04:00 PM');
	await expect(page.getByText('ends: 2026-10-27T16:00')).toBeVisible();
});

test('a date range picker takes its start and end from one calendar', async ({ page }) => {
	await open(page, '/forms/date-range-picker');
	const start = page.getByRole('textbox', { name: 'Project dates Start' });
	const end = page.getByRole('textbox', { name: 'Project dates End' });
	await expect(start).toHaveValue('10/05/2026');
	await expect(end).toHaveValue('10/23/2026');
	await page.getByRole('button', { name: 'Choose dates' }).click();
	await page.getByRole('button', { name: 'Monday, October 12, 2026' }).click();
	await page.getByRole('button', { name: 'Friday, October 16, 2026' }).click();
	await expect(start).toHaveValue('10/12/2026');
	await expect(end).toHaveValue('10/16/2026');
	await expect(end).toBeFocused();
	await expect(page.getByText('start: 2026-10-12, end: 2026-10-16')).toBeVisible();
});

for (const colorScheme of ['light', 'dark'] as const) {
	test(`the date range picker marks the days between the ends in ${colorScheme} forced colours`, async ({
		page
	}) => {
		await page.emulateMedia({ forcedColors: 'active', colorScheme, reducedMotion: 'reduce' });
		test.skip(
			!(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)),
			'This engine cannot emulate forced colours'
		);
		await page.clock.setFixedTime(new Date('2026-10-14T12:00:00Z'));
		await open(page, '/forms/date-range-picker');
		await page.getByRole('button', { name: 'Choose dates' }).click();
		const monday = page.getByRole('button', { name: 'Monday, October 12, 2026' });
		const cell = page.getByRole('gridcell').filter({ has: monday });
		const start = page.getByRole('button', { name: 'Friday, October 9, 2026' });

		// The 12th is inside 5–23 October. Starting a new range on the 9th clears it.
		await expect(cell).toHaveAttribute('aria-selected', 'true');
		await expect(monday).toHaveCSS('text-decoration-line', 'underline');
		await start.press('Enter');
		await expect(monday).toHaveCSS('text-decoration-line', 'none');

		// Preview 9–16 October. The 12th is marked again, but is not yet selected.
		await page.keyboard.press('ArrowDown');
		await expect(page.getByRole('button', { name: 'Friday, October 16, 2026' })).toBeFocused();
		await expect(start).toHaveCSS('text-decoration-line', 'none');
		await expect(cell).toHaveAttribute('aria-selected', 'false');
		await expect(monday).toHaveCSS('text-decoration-line', 'underline');
	});
}
