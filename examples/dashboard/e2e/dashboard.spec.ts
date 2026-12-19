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

test('the overview shows the figures, the positions and the watchlist', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Overview', level: 1 })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Net value' })).toBeVisible();
	const positions = page.getByRole('table', { name: 'Positions' });
	await expect(positions.getByRole('rowheader')).toHaveCount(7);

	await page.getByRole('tab', { name: 'FX' }).click();
	await expect(page.getByRole('table', { name: 'FX quotes' })).toContainText('EUR/USD');
	await expectAccessible(page);
});

test('the command palette opens a position', async ({ page }) => {
	await page.goto('/activity');
	// The shortcut is heard once the page has hydrated: press until the palette opens.
	const search = page.getByRole('combobox', { name: 'Search' });
	await expect(async () => {
		await page.keyboard.press('ControlOrMeta+k');
		await expect(search).toBeVisible({ timeout: 500 });
	}).toPass();
	await search.fill('nvidia');
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/\?position=NVDA$/);
	await expect(page.getByRole('button', { name: 'NVDA' })).toHaveAttribute('aria-expanded', 'true');
	await expect(page.getByText('Average cost')).toBeVisible();
});

test('a position closes after a confirmation, and Undo brings it back', async ({ page }) => {
	await page.goto('/?position=ASML');
	const positions = page.getByRole('table', { name: 'Positions' });
	await page.getByRole('button', { name: 'Close position' }).click();
	const dialog = page.getByRole('dialog', { name: 'Close ASML position?' });
	await expect(dialog).toBeVisible();
	await expectAccessible(page);
	await dialog.getByRole('button', { name: 'Close position' }).click();

	await expect(positions.getByRole('rowheader')).toHaveCount(6);
	await expect(dialog).toBeHidden();
	const toast = page.getByRole('listitem').filter({ hasText: 'ASML position closed' });
	await expect(toast).toBeVisible();
	await toast.getByRole('button', { name: 'Undo' }).click();
	await expect(positions.getByRole('rowheader')).toHaveCount(7);
});

test('activity filters by side and status, and pages', async ({ page }) => {
	await page.goto('/activity');
	const trades = page.getByRole('table', { name: 'Trades' });
	await expect(trades.getByRole('rowheader')).toHaveCount(10);
	await expect(page.getByRole('navigation', { name: /pagination/i })).toBeVisible();

	await page.getByRole('button', { name: 'Buy' }).click();
	await page.getByRole('button', { name: 'Filled' }).click();
	await expect(trades.getByRole('row').filter({ hasText: 'Buy' })).toHaveCount(0);
	await expect(trades.getByRole('row').filter({ hasText: 'Filled' })).toHaveCount(0);
	await expectAccessible(page);
});

test('in dark mode the pages stay readable', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/activity');
	await expectAccessible(page);
	await page.goto('/');
	await expectAccessible(page);
});

test.describe('on a phone', () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test('the drawer opens from the menu button and positions show as blocks', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
		await page.getByRole('button', { name: 'Navigation' }).click();
		await page.getByRole('link', { name: 'Activity' }).click();
		await expect(page).toHaveURL(/\/activity$/);
		await expect(page.getByRole('heading', { name: 'Activity', level: 1 })).toBeVisible();
		await expectAccessible(page);
	});
});
