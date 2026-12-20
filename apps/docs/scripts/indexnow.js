// Tells search engines that take IndexNow (Bing, Yandex, Seznam, Naver) which pages of the docs
// site to crawl again, after main is deployed. The key is public by design: the file of the same
// name in static/ proves the site is ours.
//
//   node apps/docs/scripts/indexnow.js <docs build folder>
//
// A failure is reported as a warning and never fails the deploy: crawling catches up anyway.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const KEY = '9c736aa630facc281d3f003a910906cd';
export const HOST = 'sveltier.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
/** The most URLs IndexNow takes in one request. */
const LIMIT = 10_000;

/**
 * The page URLs of a sitemap, on this site only.
 * @param {string} sitemap
 * @returns {string[]}
 */
export function urls(sitemap) {
	const found = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
	return [...new Set(found)].filter((url) => new URL(url).host === HOST).slice(0, LIMIT);
}

/**
 * The IndexNow request for a list of URLs.
 * @param {string[]} list
 * @returns {{ endpoint: string, body: { host: string, key: string, keyLocation: string, urlList: string[] } }}
 */
export function submission(list) {
	return {
		endpoint: ENDPOINT,
		body: { host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: list }
	};
}

async function main(build) {
	const list = urls(readFileSync(join(build, 'sitemap.xml'), 'utf8'));
	if (list.length === 0) {
		console.log('::warning::IndexNow: the sitemap lists no pages, so nothing was submitted.');
		return;
	}
	const { endpoint, body } = submission(list);
	try {
		const response = await fetch(endpoint, {
			method: 'POST',
			headers: { 'content-type': 'application/json; charset=utf-8' },
			body: JSON.stringify(body),
			signal: AbortSignal.timeout(30_000)
		});
		// 200 and 202 both mean accepted; 202 while the key is being checked.
		if (response.ok) console.log(`IndexNow: submitted ${list.length} pages (${response.status}).`);
		else
			console.log(
				`::warning::IndexNow refused the pages: ${response.status} ${await response.text()}`
			);
	} catch (error) {
		console.log(
			`::warning::IndexNow could not be reached: ${error instanceof Error ? error.message : error}`
		);
	}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	if (!process.argv[2]) throw new Error('Usage: node indexnow.js <docs build folder>');
	await main(process.argv[2]);
}
