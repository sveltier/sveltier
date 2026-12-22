import { readFileSync } from 'node:fs';
import { expect, test, type Browser, type Page } from '@playwright/test';

/** Opens a page and waits until it has hydrated: the root theme is applied after mount. */
async function open(page: Page, path: string) {
	await page.goto(path);
	await expect(page.locator('html')).toHaveAttribute('data-sv-theme', /.+/);
}

/** The example as the server sends it, before any script runs, on a screen this wide. */
async function withoutScript(browser: Browser, width: number) {
	const context = await browser.newContext({
		javaScriptEnabled: false,
		viewport: { width, height: 800 }
	});
	const page = await context.newPage();
	await page.goto('/examples/app-layout/bar/overview');
	return { page, close: () => context.close() };
}

// The app layout example, prerendered: the layout is right before any script runs, and the
// drawer moves between the grid and a modal drawer with the width of the screen.

test('the server sends the drawer beside the content on a wide screen', async ({ browser }) => {
	const { page, close } = await withoutScript(browser, 1280);
	const drawer = page.getByRole('navigation', { name: 'Main' });
	await expect(drawer).toBeVisible();
	const nav = await drawer.boundingBox();
	const main = await page.getByRole('main').boundingBox();
	expect(main!.x).toBeCloseTo(nav!.x + nav!.width, 0);
	await expect(page.getByRole('button', { name: 'Navigation' })).toBeHidden();
	await close();
});

test('the server sends the content full width with a menu button on a phone', async ({
	browser
}) => {
	const { page, close } = await withoutScript(browser, 390);
	await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
	await expect(page.getByRole('button', { name: 'Navigation' })).toBeVisible();
	expect((await page.getByRole('main').boundingBox())!.x).toBe(0);
	await close();
});

test.describe('on a phone', () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test('the menu button opens the drawer, and a link in it closes it', async ({ page }) => {
		await open(page, '/examples/app-layout/bar/overview');
		const menu = page.getByRole('button', { name: 'Navigation' });
		await menu.click();
		const drawer = page.getByRole('dialog', { name: 'Navigation' });
		await expect(drawer).toBeVisible();
		await expect(menu).toHaveAttribute('aria-expanded', 'true');
		await drawer.getByRole('link', { name: 'Payments' }).click();
		await expect(drawer).toBeHidden();
		await expect(page).toHaveURL(/\/examples\/app-layout\/bar\/payments$/);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Payments');
	});
});

test('the rail narrows the drawer to its icons, and the links keep their names', async ({
	page
}) => {
	await page.setViewportSize({ width: 1280, height: 800 });
	await open(page, '/examples/app-layout/bar/overview');
	const drawer = page.getByRole('navigation', { name: 'Main' });
	const wide = (await drawer.boundingBox())!.width;
	await page.getByRole('button', { name: 'Collapse' }).click();
	await expect.poll(async () => (await drawer.boundingBox())!.width).toBeLessThan(wide / 3);
	await expect(drawer.getByRole('link', { name: 'Payments' })).toBeVisible();
});

test('the docs page shows the example on a desktop and on a phone', async ({ page }) => {
	await open(page, '/layout/app-layout');
	const frame = page.frameLocator('iframe[title="App layout example"]');
	await expect(frame.getByRole('navigation', { name: 'Main' })).toBeVisible();
	await page.getByRole('radio', { name: 'Phone' }).click();
	await expect(frame.getByRole('button', { name: 'Navigation' })).toBeVisible();
	await expect(frame.getByRole('navigation', { name: 'Main' })).toBeHidden();
});

// The preview server ignores Cloudflare's _headers, which forbid frames on every other page.
test('the deployed site lets its own pages frame the examples, and no other site', () => {
	const rules = readFileSync(new URL('../static/_headers', import.meta.url), 'utf8');
	const examples = rules.split(/\n\s*\n/).find((rule) => /^\/examples\/\*$/m.test(rule));
	expect(examples).toContain('! X-Frame-Options');
	expect(examples).toContain("Content-Security-Policy: frame-ancestors 'self'");
});

test('the grid lays three accounts a line on a desktop, and one a line on a phone', async ({
	page
}) => {
	await page.setViewportSize({ width: 1280, height: 800 });
	await open(page, '/layout/grid');
	const columns = page.locator('.docs-demo .sv-col');
	const lines = async () => {
		const boxes = await Promise.all((await columns.all()).map((column) => column.boundingBox()));
		return new Set(boxes.map((box) => Math.round(box!.y))).size;
	};
	await expect(columns).toHaveCount(3);
	expect(await lines()).toBe(1);
	await page.setViewportSize({ width: 390, height: 844 });
	await expect.poll(lines).toBe(3);
});

test('a splitter resizes its pane under a dragged pointer and with the arrow keys', async ({
	page
}) => {
	await page.setViewportSize({ width: 1280, height: 800 });
	await open(page, '/layout/splitter');
	const line = page.getByRole('separator', { name: 'Projects' });
	const pane = page.locator('#splitter-demo-projects');
	await expect(line).toHaveAttribute('aria-valuenow', '208');
	const box = (await line.boundingBox())!;
	const x = box.x + box.width / 2;
	const y = box.y + box.height / 2;
	// The pointer leaves the line at once and is still followed, as the line holds it.
	await page.mouse.move(x, y);
	await page.mouse.down();
	await page.mouse.move(x + 60, y + 40, { steps: 4 });
	await expect(line).toHaveAttribute('aria-valuenow', '268');
	await page.mouse.move(x + 400, y, { steps: 4 });
	await page.mouse.up();
	await expect(line).toHaveAttribute('aria-valuenow', '320');
	expect(Math.round((await pane.boundingBox())!.width)).toBe(320);
	await expect(line).toBeFocused();
	await page.keyboard.press('ArrowLeft');
	await expect(line).toHaveAttribute('aria-valuenow', '307');
	await page.keyboard.press('Home');
	await expect(line).toHaveAttribute('aria-valuenow', '144');
	// The log is under its line: the up arrow makes it taller.
	const log = page.getByRole('separator', { name: 'Activity' });
	await log.focus();
	await page.keyboard.press('ArrowUp');
	await expect(log).toHaveAttribute('aria-valuenow', '102');
	const activity = (await page.locator('#splitter-demo-activity').boundingBox())!;
	expect(Math.round(activity.height)).toBe(102);
});
