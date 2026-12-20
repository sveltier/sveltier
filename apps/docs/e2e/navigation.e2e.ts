import { expect, test } from '@playwright/test';
import { FLAT } from '../src/lib/docs/nav.ts';

test('the sidebar lists every page and marks the current one', async ({ page }) => {
	await page.goto('/getting-started/quick-start');
	const sidebar = page.getByRole('navigation', { name: 'Documentation' });
	await expect(sidebar.getByRole('link')).toHaveCount(FLAT.length);
	await expect(sidebar.getByRole('link', { name: 'Quick start' })).toHaveAttribute(
		'aria-current',
		'page'
	);

	await sidebar.getByRole('link', { name: 'Theme contract' }).click();
	await expect(page).toHaveURL(/\/theming\/contract$/);
	await expect(page.getByRole('heading', { level: 1, name: 'Theme contract' })).toBeVisible();
	await expect(sidebar.getByRole('link', { name: 'Theme contract' })).toHaveAttribute(
		'aria-current',
		'page'
	);
});

test('previous and next links follow the navigation order', async ({ page }) => {
	const [first, second] = FLAT;
	await page.goto(`/${first!.path}`);
	const pager = page.getByRole('navigation', { name: 'Previous and next page' });
	await expect(pager.getByRole('link', { name: /Previous/ })).toHaveCount(0);
	await pager.getByRole('link', { name: new RegExp(`Next.*${second!.title}`) }).click();
	await expect(page).toHaveURL(new RegExp(`/${second!.path}$`));
	await expect(
		pager.getByRole('link', { name: new RegExp(`Previous.*${first!.title}`) })
	).toBeVisible();
});

test('every page has one h1 and a table of contents on wide screens', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto('/getting-started/server-rendering');
	await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
	const toc = page.getByRole('navigation', { name: 'On this page' });
	await expect(toc.getByRole('link').first()).toBeVisible();
	await toc.getByRole('link', { name: 'Content Security Policy' }).click();
	await expect(page).toHaveURL(/#csp$/);
});

test('every theme pack has its own page', async ({ page }) => {
	for (const pack of ['monolith', 'heritage', 'aurora', 'maison', 'milano']) {
		await page.goto(`/theme-packs/${pack}`);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(
			pack[0]!.toUpperCase() + pack.slice(1)
		);
		await expect(page.locator(`.docs-frame[data-sv-theme="${pack}-dark"]`)).toBeVisible();
	}
});

test.describe('on a phone', () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test('the menu button opens and closes the navigation', async ({ page }) => {
		await page.goto('/theming');
		await expect(page.locator('html')).toHaveAttribute('data-sv-theme', /.+/);
		const menu = page.getByRole('button', { name: 'Navigation' });
		const sidebar = page.getByRole('navigation', { name: 'Documentation' });
		await expect(sidebar).toBeHidden();

		await menu.click();
		await expect(sidebar).toBeVisible();
		await expect(menu).toHaveAttribute('aria-expanded', 'true');
		// The drawer runs the height of the screen, and its list scrolls to the last page.
		const drawer = await page.getByRole('dialog', { name: 'Navigation' }).boundingBox();
		expect(drawer!.y + drawer!.height).toBeCloseTo(844, 0);
		const last = sidebar.getByRole('link').last();
		await last.scrollIntoViewIfNeeded();
		await expect(last).toBeInViewport();

		await page.keyboard.press('Escape');
		await expect(sidebar).toBeHidden();
		await expect(menu).toBeFocused();

		await menu.click();
		await sidebar.getByRole('link', { name: 'Colours' }).click();
		await expect(page).toHaveURL(/\/theming\/colors$/);
		await expect(sidebar).toBeHidden();
	});
});
