// Structured data (schema.org JSON-LD) that search engines and AI assistants read to say what
// the site describes: the library on the home page, questions and answers on the FAQ.
import { version } from '@sveltier/ui/package.json';

export const SITE = 'https://sveltier.com';
const REPOSITORY = 'https://github.com/sveltier/sveltier';

/** A `<script type="application/ld+json">` element for `{@html}`, safe to place in the head. */
export function jsonLd(data: object): string {
	// `<` is escaped so no string in the data can close the script element early.
	const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(
		/</g,
		'\\u003c'
	);
	return `<script type="application/ld+json">${json}</script>`;
}

/** The library: what it is, where its code and package live, and the version on npm. */
export function library(description: string): object {
	return {
		'@type': 'SoftwareSourceCode',
		name: 'Sveltier',
		alternateName: '@sveltier/ui',
		description,
		url: SITE,
		codeRepository: REPOSITORY,
		programmingLanguage: ['TypeScript', 'Svelte'],
		runtimePlatform: 'Svelte 5',
		license: 'https://opensource.org/licenses/MIT',
		version,
		sameAs: [REPOSITORY, 'https://www.npmjs.com/package/@sveltier/ui']
	};
}

/** Questions with their answers, as plain text. */
export function faq(entries: readonly { question: string; answer: string }[]): object {
	return {
		'@type': 'FAQPage',
		mainEntity: entries.map(({ question, answer }) => ({
			'@type': 'Question',
			name: question,
			acceptedAnswer: { '@type': 'Answer', text: answer }
		}))
	};
}
