import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { FLAT } from '../src/lib/docs/nav.ts';

const ORIGIN = 'https://sveltier.com';

test('the sitemap lists the home page and every page of the navigation', async ({ request }) => {
	const response = await request.get('/sitemap.xml');
	expect(response.status()).toBe(200);
	expect(response.headers()['content-type']).toContain('xml');
	const locations = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
	expect(new Set(locations).size).toBe(locations.length);
	expect(locations).toContain(`${ORIGIN}/`);
	for (const { path } of FLAT) expect(locations).toContain(`${ORIGIN}/${path}`);
	expect(locations.some((location) => location.includes('/examples/'))).toBe(false);
});

test('robots.txt points at the sitemap', async ({ request }) => {
	expect(await (await request.get('/robots.txt')).text()).toContain(
		`Sitemap: ${ORIGIN}/sitemap.xml`
	);
});

test('a page names its own canonical URL in the prerendered HTML', async ({ request }) => {
	const html = await (await request.get('/components/button')).text();
	expect(html).toContain(`<link rel="canonical" href="${ORIGIN}/components/button"`);
});

test('a docs page has a link preview with its own title and description', async ({ request }) => {
	const html = await (await request.get('/components/button')).text();
	expect(html).toContain('property="og:title" content="Button · Sveltier"');
	expect(html).toMatch(/property="og:description" content="[^"]+"/);
	expect(html).toContain(`property="og:image" content="${ORIGIN}/social-card.png"`);
	expect(html).toContain('name="twitter:card" content="summary_large_image"');
});

test('an example app shown in a frame has no canonical URL', async ({ request }) => {
	const html = await (await request.get('/examples/gallery/dark')).text();
	expect(html).not.toContain('rel="canonical"');
});

/** The JSON-LD blocks of a prerendered page. */
async function structuredData(request: import('@playwright/test').APIRequestContext, path: string) {
	const html = await (await request.get(path)).text();
	return [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(
		(m) => JSON.parse(m[1]!) as Record<string, unknown>
	);
}

test('the home page describes the library as structured data, at its npm version', async ({
	request
}) => {
	const [data] = await structuredData(request, '/');
	const { version } = JSON.parse(
		readFileSync(new URL('../../../packages/sveltier/package.json', import.meta.url), 'utf8')
	) as { version: string };
	expect(data).toMatchObject({
		'@context': 'https://schema.org',
		'@type': 'SoftwareSourceCode',
		name: 'Sveltier',
		codeRepository: 'https://github.com/sveltier/sveltier',
		version
	});
});

test('the FAQ gives its questions and answers as structured data, as the page shows them', async ({
	page,
	request
}) => {
	const [data] = await structuredData(request, '/getting-started/faq');
	expect(data?.['@type']).toBe('FAQPage');
	const entries = data?.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
	expect(entries.length).toBeGreaterThan(5);
	await page.goto('/getting-started/faq');
	for (const entry of entries) {
		const heading = page.getByRole('heading', { level: 2, name: entry.name });
		await expect(heading).toBeVisible();
		await expect(page.getByText(entry.acceptedAnswer.text, { exact: true })).toBeVisible();
	}
});
