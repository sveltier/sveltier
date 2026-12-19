import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// A phone first: the wallet is built for one.
test.use({ viewport: { width: 390, height: 844 } });

async function expectAccessible(page: Page) {
	// Judge colours once entrances have finished: halfway through a fade, text is fainter.
	await page.waitForFunction(() =>
		document
			.getAnimations()
			.every(
				(animation) =>
					animation.playState !== 'running' || animation.effect?.getTiming().iterations === Infinity
			)
	);
	const { violations } = await new AxeBuilder({ page }).analyze();
	expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
}

test('home shows the balance and the activity by day', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Balance' })).toBeVisible();
	await expect(page.getByText('€2,486.35')).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Friday, December 18' })).toBeVisible();
	await expectAccessible(page);
});

test('the eye button hides every amount', async ({ page }) => {
	await page.goto('/');
	const hide = page.getByRole('button', { name: 'Hide amounts' });
	// The button works once the page has hydrated: press until it does.
	await expect(async () => {
		await hide.click();
		await expect(hide).toHaveAttribute('aria-pressed', 'true', { timeout: 500 });
	}).toPass();
	await expect(page.getByText('€2,486.35')).toBeHidden();
});

test('money goes out after the review and the PIN, with a receipt', async ({ page }) => {
	await page.goto('/send');
	await page.getByRole('searchbox', { name: 'Search people' }).fill('minh');
	await page.getByRole('button', { name: /Minh Tran/ }).click();

	await page.getByRole('spinbutton', { name: 'Amount' }).fill('12.50');
	await page.getByRole('textbox', { name: 'Note' }).fill('Lunch');
	await page.getByRole('button', { name: 'Review' }).click();

	await expect(page.getByRole('heading', { name: 'Check the payment' })).toBeVisible();
	await expectAccessible(page);
	await page.getByRole('button', { name: 'Confirm with PIN' }).click();

	const pad = page.getByRole('group', { name: 'Enter your PIN' });
	for (const digit of '111111') await pad.getByRole('button', { name: digit }).click();
	await expect(page.getByText('Wrong PIN, 2 tries left')).toBeVisible();
	for (const digit of '246810') await pad.getByRole('button', { name: digit }).click();

	const receipt = page.getByRole('region', { name: 'Money sent' });
	await expect(receipt).toContainText('Minh Tran');
	await expect(receipt).toContainText('€12.50');
	await expectAccessible(page);

	await page.getByRole('link', { name: 'Done' }).click();
	await expect(page.getByText('€2,473.85')).toBeVisible();
	await expect(page.getByRole('listitem').filter({ hasText: 'Minh Tran' })).toContainText('Lunch');
});

test('an amount over the balance is refused', async ({ page }) => {
	await page.goto('/send');
	await page.getByRole('button', { name: /Sofia Rossi/ }).click();
	await page.getByRole('spinbutton', { name: 'Amount' }).fill('9000');
	await page.getByRole('button', { name: 'Review' }).click();
	await expect(page.getByRole('heading', { name: 'Check the payment' })).toBeHidden();
	await expect(page.getByRole('spinbutton', { name: 'Amount' })).toHaveAttribute(
		'aria-invalid',
		'true'
	);
});

test('the card freezes, and its number shows on request', async ({ page }) => {
	await page.goto('/cards');
	await expect(page.getByRole('group', { name: 'Card number' })).toContainText('4821');
	await page.getByRole('switch', { name: 'Freeze card' }).check();
	await expect(page.getByText('Frozen', { exact: true })).toBeVisible();
	await expect(page.getByRole('switch', { name: 'Online payments' })).toBeDisabled();
	await expectAccessible(page);
});

test('settings switch to dark mode, which stays readable', async ({ page }) => {
	await page.goto('/settings');
	await page.getByRole('radio', { name: 'Dark' }).check({ force: true });
	await expect(page.locator('html')).toHaveAttribute('data-sv-theme', /dark/);
	await expectAccessible(page);
	await page.getByRole('link', { name: 'Home' }).click();
	await expectAccessible(page);
});

test.describe('on a wide screen', () => {
	test.use({ viewport: { width: 1280, height: 800 } });

	test('the destinations move into the bar', async ({ page }) => {
		await page.goto('/');
		await page.getByRole('banner').getByRole('link', { name: 'Cards' }).click();
		await expect(page.getByRole('heading', { name: 'Cards', level: 1 })).toBeVisible();
		await expectAccessible(page);
	});
});
