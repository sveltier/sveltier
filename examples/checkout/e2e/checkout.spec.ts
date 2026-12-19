import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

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

/** Every required field, with values that pass. A payment provider's published test card. */
async function fillValid(page: Page) {
	await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
	await page.getByRole('textbox', { name: 'Full name' }).fill('Test Customer');
	await page.getByRole('textbox', { name: 'Address', exact: true }).fill('1 Test Street');
	await page.getByRole('textbox', { name: 'Postcode' }).fill('75003');
	await page.getByRole('textbox', { name: 'City' }).fill('Paris');
	await page.getByRole('textbox', { name: 'Card number' }).fill('4242 4242 4242 4242');
	await page.getByRole('textbox', { name: 'Expiry' }).fill('12/34');
	await page.getByRole('textbox', { name: 'Security code' }).fill('123');
	await page.getByRole('checkbox', { name: 'I accept the terms of sale' }).check();
}

const summary = (page: Page) => page.getByRole('region', { name: 'Your order' });

test('the page shows the order, the form and the total', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Checkout', level: 1 })).toBeVisible();
	await expect(summary(page).getByRole('listitem')).toHaveCount(3);
	await expect(page.getByRole('button', { name: /Pay €660\.00/ })).toBeVisible();
	await expectAccessible(page);
});

test('a promo code, a delivery choice and a quantity change the total', async ({ page }) => {
	await page.goto('/');
	const pay = page.getByRole('button', { name: /^Pay/ });
	await page.getByRole('textbox', { name: 'Promo code' }).fill('nope');
	await page.getByRole('button', { name: 'Apply' }).click();
	await expect(page.getByText('This code is not valid')).toBeVisible();

	await page.getByRole('textbox', { name: 'Promo code' }).fill('welcome10');
	await page.getByRole('button', { name: 'Apply' }).click();
	await expect(summary(page)).toContainText('WELCOME10');
	await expect(pay).toContainText('€594.00');

	// Each delivery radio is read out with its price; Standard is free above €150.
	await expect(page.getByRole('radio', { name: /^Standard\s*Free$/ })).toBeAttached();
	await page.getByRole('radio', { name: /^Express\s*€14$/ }).check({ force: true });
	await expect(pay).toContainText('€608.00');

	await page.getByRole('spinbutton', { name: 'Quantity of Cashmere gloves' }).fill('2');
	await page.getByRole('spinbutton', { name: 'Quantity of Cashmere gloves' }).blur();
	await expect(pay).toContainText('€693.50');
});

test('a removed item comes back with Undo', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: 'Remove Silk twill scarf' }).click();
	await expect(summary(page).getByRole('listitem')).toHaveCount(2);
	const toast = page.getByRole('listitem').filter({ hasText: 'Silk twill scarf removed' });
	await toast.getByRole('button', { name: 'Undo' }).click();
	await expect(summary(page).getByRole('listitem')).toHaveCount(3);
});

test('an incomplete form does not pay, and says what is wrong', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('textbox', { name: 'Postcode' }).fill('ABC');
	await page.getByRole('textbox', { name: 'Card number' }).fill('4242 4242 4242 4241');
	await page.getByRole('button', { name: /^Pay/ }).click();
	await expect(page.getByRole('textbox', { name: 'Email' })).toBeFocused();
	await expect(page.getByText('Write a postcode such as 75003')).toBeVisible();
	await expect(page.getByText('This card number is not valid. Check the digits')).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Thank you' })).toBeHidden();
	await expectAccessible(page);
});

test('a complete form pays and shows the receipt', async ({ page }) => {
	await page.goto('/');
	await fillValid(page);
	await page.getByRole('button', { name: /^Pay/ }).click();
	await expect(page.getByRole('heading', { name: 'Thank you' })).toBeVisible();
	const receipt = page.getByRole('region', { name: /^Order AN-\d{6}$/ });
	await expect(receipt).toContainText('€660.00');
	await expect(page.getByText('test@example.com')).toBeVisible();
	await expectAccessible(page);
});

test('in dark mode the page stays readable', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/');
	await expectAccessible(page);
});

test.describe('on a phone', () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test('the summary comes first, and nothing scrolls sideways', async ({ page }) => {
		await page.goto('/');
		const top = async (name: string) =>
			(await page.getByRole('heading', { name, exact: true }).boundingBox())?.y ?? 0;
		expect(await top('Your order')).toBeLessThan(await top('Contact'));
		const width = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(width).toBeLessThanOrEqual(390);
		await expectAccessible(page);
	});
});
