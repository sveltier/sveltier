import { expect, test, type Page } from '@playwright/test';
import config from '../../../packages/sveltier/size.config.js';

// The landing page: the hero with the agent replay, the figures, the workbench of example apps
// with its theme controls, the chapters on how agents use Sveltier, and the closing call.

/** Opens one of the example apps under the hero. */
async function example(page: Page, name: string) {
	await page.goto('/');
	const tab = page.getByRole('tablist', { name: 'Example apps' }).getByRole('tab', { name });
	// Retried until hydration has wired the tabs.
	await expect(async () => {
		await tab.click();
		await expect(tab).toHaveAttribute('aria-selected', 'true', { timeout: 1000 });
	}).toPass();
	await page.locator('.examples__frame').scrollIntoViewIfNeeded();
}

test('the hero says what Sveltier is and where to start', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		/Your agent writes it\.\s*Sveltier gets it right\./
	);
	await page.getByRole('link', { name: 'Get started' }).click();
	await expect(page).toHaveURL(/\/getting-started\/installation$/);
});

test('the app bar shows the logo, and the site has its icons and social card', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('link', { name: 'Sveltier', exact: true })).toBeVisible();
	await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveCount(1);
	await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
	const card = await page.locator('meta[property="og:image"]').getAttribute('content');
	expect(card).toMatch(/^https?:\/\/.+\/social-card\.png$/);
	expect((await page.request.get(new URL(card!).pathname)).status()).toBe(200);
});

test.describe('the agent replay', () => {
	test.use({ reducedMotion: 'no-preference' });

	test('types the prompt, streams the source and shows the real component', async ({ page }) => {
		await page.goto('/');
		const replay = page.locator('.replay');
		// The replay runs twelve seconds after hydration; slow CI browsers need the headroom.
		await expect(replay.getByText('svelte-check: 0 errors')).toBeVisible({ timeout: 30_000 });
		await expect(replay.getByRole('region', { name: 'Traffic.svelte' })).toContainText(
			"import { Avatar, Card, Chip, List, ListItem, SegmentedControl } from '@sveltier/ui';"
		);
		const preview = replay.locator('.replay__frame');
		await expect(preview.getByRole('heading', { name: 'Traffic' })).toBeVisible();
		await expect(preview).toContainText('48,210 visitors');
		const lines = replay.locator('.replay__line');
		await expect(replay.locator('.replay__line.is-in')).toHaveCount(await lines.count());
	});

	test('switching the example rebuilds it', async ({ page }) => {
		await page.goto('/');
		await page
			.getByRole('radiogroup', { name: 'Example' })
			.getByRole('radio', { name: 'Deploy' })
			.click();
		const replay = page.locator('.replay');
		await expect(replay.getByText('Wrote Deploy.svelte')).toBeVisible({ timeout: 30_000 });
		await expect(
			replay.locator('.replay__frame').getByRole('heading', { name: 'Production' })
		).toBeVisible();
	});

	// An endless animation keeps the browser redrawing the hero, which made scrolling past it slow.
	test('leaves the replay still once it has played', async ({ page }) => {
		await page.goto('/');
		// Once hydrated, the replay starts over; every step is done when it ends.
		const replay = page.locator('.replay[data-live]');
		await expect(replay).toBeVisible();
		await expect(replay.locator('.replay__step[data-state="done"]')).toHaveCount(6, {
			timeout: 30_000
		});
		// The last short transitions (the error fading out, the final tick) end within a moment;
		// what must not be there is anything that keeps running.
		await expect
			.poll(
				() =>
					page.evaluate(() => {
						const hero = document.querySelector('.hero');
						return document
							.getAnimations()
							.filter((animation) => animation.playState === 'running')
							.map((animation) => (animation.effect as KeyframeEffect | null)?.target)
							.filter((target) => target && hero?.contains(target))
							.map((target) => target!.getAttribute('class'));
					}),
				{ timeout: 5_000 }
			)
			.toEqual([]);
	});
});

test('reduced motion shows the finished replay at once', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	const replay = page.locator('.replay');
	await expect(replay.getByText('svelte-check: 0 errors')).toBeVisible();
	const lines = await replay.locator('.replay__line').count();
	await expect(replay.locator('.replay__line.is-in')).toHaveCount(lines);
	const bands = await replay.locator('.replay__band').count();
	await expect(replay.locator('.replay__band.is-out')).toHaveCount(bands);
});

test('the replay preview switches between light and dark', async ({ page }) => {
	await page.goto('/');
	const frame = page.locator('.replay__frame');
	await expect(frame).toHaveAttribute('data-sv-theme', 'monolith-light');
	await page
		.getByRole('radiogroup', { name: 'Preview mode' })
		.getByRole('radio', { name: 'Dark' })
		.click();
	await expect(frame).toHaveAttribute('data-sv-theme', 'monolith-dark');
	// The site itself keeps its theme.
	await expect(page.locator('html')).toHaveAttribute('data-sv-theme', 'system');
});

test('the workbench restyles the running app and can theme the whole site', async ({ page }) => {
	await page.goto('/');
	const frame = page.locator('.examples__frame');
	await frame.scrollIntoViewIfNeeded();
	await expect(frame).toHaveAttribute('data-sv-theme', 'monolith-dark');
	await page
		.getByRole('radiogroup', { name: 'App theme pack' })
		.getByRole('radio', { name: 'Heritage' })
		.click();
	await page
		.getByRole('radiogroup', { name: 'App mode' })
		.getByRole('radio', { name: 'Light' })
		.click();
	await expect(frame).toHaveAttribute('data-sv-theme', 'heritage-light');
	await page.getByRole('button', { name: 'Use Heritage on this site' }).click();
	await expect(page.locator('html')).toHaveAttribute('data-sv-theme', 'heritage-light');
});

test('the figures come from the size config', async ({ page }) => {
	await page.goto('/');
	const stats = page.getByRole('definition');
	const components = config.filter((entry: { name: string }) => /^[A-Z]/.test(entry.name));
	const typical = config.find((entry: { name: string }) => entry.name.startsWith('typical app'));
	await expect(stats.nth(1)).toHaveText(typical?.limit ?? 'missing typical app budget');
	await expect(stats.nth(2)).toHaveText(String(components.length));
});

test('the dashboard works on the page: an invite sends with an undo', async ({ page }) => {
	await page.goto('/');
	const form = page
		.locator('form')
		.filter({ has: page.getByRole('button', { name: 'Send invite' }) });
	await form.scrollIntoViewIfNeeded();
	// Retried until hydration has wired the form.
	await expect(async () => {
		await form.getByRole('textbox', { name: 'Email' }).fill('kai@example.com');
		await form.getByRole('button', { name: 'Send invite' }).click();
		await expect(
			page.getByRole('listitem').filter({ hasText: 'Invite sent to kai@example.com' })
		).toBeVisible({ timeout: 1000 });
	}).toPass();
});

test('the tasks example filters, searches and pages', async ({ page }) => {
	await example(page, 'Tasks');
	const table = page.getByRole('table', { name: 'Tasks' });
	await expect(table.getByRole('row')).toHaveCount(7);
	await page.getByRole('group', { name: 'Status' }).getByRole('button', { name: 'Done' }).click();
	await expect(page.getByText('8 tasks', { exact: true })).toBeVisible();
	await page.getByRole('group', { name: 'Status' }).getByRole('button', { name: 'All' }).click();
	await page.getByRole('searchbox', { name: 'Search tasks' }).fill('safari');
	await expect(table.getByRole('rowheader')).toHaveText([
		'Fix the sign-up form on Safari',
		'Fix the sign-up form on Safari (follow-up)'
	]);
});

test('the settings example switches sections and confirms before deleting', async ({ page }) => {
	await example(page, 'Settings');
	await page
		.getByRole('navigation', { name: 'Settings' })
		.getByRole('button', { name: 'Delete workspace' })
		.click();
	await page.getByRole('button', { name: 'Delete workspace' }).last().click();
	const dialog = page.getByRole('dialog', { name: 'Delete this workspace?' });
	await expect(dialog).toBeVisible();
	await dialog.getByRole('button', { name: 'Keep it' }).click();
	await expect(dialog).toBeHidden();
});

test('sections below the fold come in as they are reached, the first screen never waits', async ({
	page
}) => {
	await page.goto('/');
	const join = page.locator('.landing-join');
	await expect(join).toHaveAttribute('data-reveal-pending', '');
	await expect(page.locator('.hero [data-reveal-pending]')).toHaveCount(0);
	await join.scrollIntoViewIfNeeded();
	await expect(join).toHaveAttribute('data-revealed', '');
	await expect(join).toHaveCSS('opacity', '1');
});

test('the inbox example opens, archives and undoes', async ({ page }) => {
	await example(page, 'Inbox');
	const messages = page.getByRole('navigation', { name: 'Messages' });
	await messages.getByRole('button', { name: /Sara Haddad/ }).click();
	await expect(page.getByRole('heading', { name: 'Feedback from Northwind' })).toBeVisible();
	await page.getByRole('button', { name: 'Archive' }).click();
	await expect(messages.getByRole('button', { name: /Sara Haddad/ })).toHaveCount(0);
	await page
		.getByRole('listitem')
		.filter({ hasText: 'Conversation archived' })
		.getByRole('button', { name: 'Undo' })
		.click();
	await expect(messages.getByRole('button', { name: /Sara Haddad/ })).toBeVisible();
});
