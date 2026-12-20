import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { HOST, KEY, submission, urls } from './indexnow.js';

test('the key file in static/ holds the key, as IndexNow checks', () => {
	const file = new URL(`../static/${KEY}.txt`, import.meta.url);
	assert.equal(readFileSync(file, 'utf8').trim(), KEY);
});

test('urls() reads every page of the sitemap once, on this site only', () => {
	const sitemap = [
		'<urlset>',
		`  <url><loc>https://${HOST}/</loc></url>`,
		`  <url><loc>https://${HOST}/components/button</loc></url>`,
		`  <url><loc>https://${HOST}/components/button</loc></url>`,
		'  <url><loc>https://example.com/elsewhere</loc></url>',
		'</urlset>'
	].join('\n');
	assert.deepEqual(urls(sitemap), [`https://${HOST}/`, `https://${HOST}/components/button`]);
});

test('submission() names the host, the key and where the key file is', () => {
	const { endpoint, body } = submission([`https://${HOST}/`]);
	assert.equal(endpoint, 'https://api.indexnow.org/indexnow');
	assert.deepEqual(body, {
		host: HOST,
		key: KEY,
		keyLocation: `https://${HOST}/${KEY}.txt`,
		urlList: [`https://${HOST}/`]
	});
});
