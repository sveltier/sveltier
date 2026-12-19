// API tables from the library's types. Reads the declaration files that svelte-package writes
// to packages/sveltier/dist and offers every exported interface and type alias as a list of
// rows (name, type, default, description): `import rows from 'virtual:sveltier-api/ButtonProps'`.
// One module per type, so a page bundles only the tables it shows. Descriptions and defaults
// come from the JSDoc in the source, which is the single source of truth.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import type { Plugin } from 'vite';

export interface ApiRow {
	name: string;
	type: string;
	default?: string;
	/** The type requires the prop: set only then. */
	required?: true;
	description: string;
}

const PREFIX = 'virtual:sveltier-api/';
const entry = fileURLToPath(new URL('../../../packages/sveltier/dist/index.d.ts', import.meta.url));
const FORMAT =
	ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;
const external = (fileName: string) => /[\\/]node_modules[\\/]/.test(fileName);

// Attributes inherited from svelte/elements are not part of a component's own API.
const isOwn = (symbol: ts.Symbol) =>
	symbol.declarations?.some((declaration) => !external(declaration.getSourceFile().fileName)) ??
	false;

// A union of literals, in the order it was declared: `'flat' | 'tonal' | …`. Covers aliases
// written as a union of literals and aliases written as `(typeof LIST)[number]`.
function literals(checker: ts.TypeChecker, alias: ts.Symbol | undefined): string | undefined {
	const node = alias?.declarations?.find(ts.isTypeAliasDeclaration)?.type;
	if (!node) return;
	if (ts.isUnionTypeNode(node)) {
		const simple = node.types.every(
			(member) => ts.isLiteralTypeNode(member) || member.kind === ts.SyntaxKind.BooleanKeyword
		);
		return simple ? node.types.map((member) => member.getText()).join(' | ') : undefined;
	}
	if (ts.isIndexedAccessTypeNode(node)) {
		const list = checker.getTypeFromTypeNode(node.objectType);
		if (!checker.isTupleType(list)) return;
		const members = checker
			.getTypeArguments(list as ts.TypeReference)
			.map((element) => checker.typeToString(element).replace(/^"(.*)"$/, "'$1'"));
		// A list that holds both booleans reads as `boolean`, as it would in a written union.
		if (members.includes('true') && members.includes('false')) {
			members.splice(members.indexOf('true'), 1, 'boolean');
			members.splice(members.indexOf('false'), 1);
		}
		return members.join(' | ');
	}
}

function mentionsTypeParameter(checker: ts.TypeChecker, node: ts.Node): boolean {
	if (
		ts.isTypeReferenceNode(node) &&
		checker.getTypeFromTypeNode(node).flags & ts.TypeFlags.TypeParameter
	) {
		return true;
	}
	return (
		ts.forEachChild(node, (child) => mentionsTypeParameter(checker, child) || undefined) ?? false
	);
}

// The type as declared (`Snippet`, `Color`, `ClassValue | null`), with literal unions spelled
// out; the resolved type where the declaration uses a type parameter (`ref`).
function typeText(checker: ts.TypeChecker, property: ts.Symbol, at: ts.Node): string {
	const declaration = property.declarations?.[0];
	const node = declaration && ts.isPropertySignature(declaration) ? declaration.type : undefined;
	if (node && !mentionsTypeParameter(checker, node)) {
		const referenced = ts.isTypeReferenceNode(node)
			? checker.getSymbolAtLocation(node.typeName)
			: undefined;
		const alias =
			referenced && referenced.flags & ts.SymbolFlags.Alias
				? checker.getAliasedSymbol(referenced)
				: referenced;
		return literals(checker, alias) ?? node.getText();
	}
	const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(property, at));
	const text = checker.typeToString(type, at, FORMAT);
	// getNonNullableType also drops null, which is part of what `ref` can hold.
	return node && /\bnull\b/.test(node.getText()) ? `${text} | null` : text;
}

function rows(checker: ts.TypeChecker, symbol: ts.Symbol, at: ts.Node): ApiRow[] {
	const type = checker.getDeclaredTypeOfSymbol(symbol);
	return (
		checker
			.getPropertiesOfType(type)
			.filter(isOwn)
			// An old name kept only to point at the new one is not part of the API.
			.filter(
				(property) => !property.getJsDocTags(checker).some((tag) => tag.name === 'deprecated')
			)
			.map((property) => {
				const fallback = property
					.getJsDocTags(checker)
					.find((tag) => tag.name === 'default')
					?.text?.map((part) => part.text)
					.join('');
				return {
					name: property.getName(),
					type: typeText(checker, property, at),
					...(fallback ? { default: fallback } : {}),
					...(property.flags & ts.SymbolFlags.Optional ? {} : { required: true as const }),
					description: ts.displayPartsToString(property.getDocumentationComment(checker)).trim()
				};
			})
			// The props a component cannot do without come first, in their declared order.
			.sort((a, b) => Number(b.required ?? false) - Number(a.required ?? false))
	);
}

interface Extracted {
	/** Every exported interface and type alias of the package, by name. */
	tables: Record<string, ApiRow[]>;
	/** The JSDoc of each of them. */
	descriptions: Record<string, string>;
	/** The declaration files they were read from. */
	files: string[];
	/** Every value the package exports, by name, with its type. */
	values: Record<string, string>;
	/** Every exported type with no props of its own (a union, a function), with its type. */
	aliases: Record<string, string>;
	/** Every error code, with its kind and title, from `ERROR_CODES`. */
	codes: Record<string, { kind: string; title: string }>;
}

/** The text of a property whose type is a string literal, as `kind` and `title` are. */
function literal(checker: ts.TypeChecker, type: ts.Type, name: string, at: ts.Node): string {
	const property = type.getProperty(name);
	const value = property && checker.getTypeOfSymbolAtLocation(property, at);
	return value?.isStringLiteral() ? value.value : '';
}

/** Every error code in `ERROR_CODES`, read from its declared type. */
function errorCodes(
	checker: ts.TypeChecker,
	symbol: ts.Symbol,
	at: ts.Node
): Record<string, { kind: string; title: string }> {
	const codes: Record<string, { kind: string; title: string }> = {};
	for (const code of checker.getTypeOfSymbolAtLocation(symbol, at).getProperties()) {
		const entry = checker.getTypeOfSymbolAtLocation(code, at);
		codes[code.getName()] = {
			kind: literal(checker, entry, 'kind', at),
			title: literal(checker, entry, 'title', at)
		};
	}
	return codes;
}

function extract(file = entry): Extracted {
	const program = ts.createProgram([file], {
		target: ts.ScriptTarget.ES2022,
		module: ts.ModuleKind.ESNext,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		strict: true,
		skipLibCheck: true,
		noEmit: true
	});
	const checker = program.getTypeChecker();
	const source = program.getSourceFile(file);
	const module = source && checker.getSymbolAtLocation(source);
	if (!source || !module) {
		throw new Error(
			`[sveltier-api] No declarations at ${file}. Build the package first: pnpm --filter @sveltier/ui build`
		);
	}
	const tables: Record<string, ApiRow[]> = {};
	const descriptions: Record<string, string> = {};
	const values: Record<string, string> = {};
	const aliases: Record<string, string> = {};
	let codes: Record<string, { kind: string; title: string }> = {};
	for (const exported of checker.getExportsOfModule(module)) {
		const symbol =
			exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
		if (symbol.flags & ts.SymbolFlags.Value) {
			const type = checker.getTypeOfSymbolAtLocation(symbol, source);
			values[exported.getName()] = checker.typeToString(type, source, FORMAT);
			if (exported.getName() === 'ERROR_CODES') codes = errorCodes(checker, symbol, source);
		}
		if (!(symbol.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias))) continue;
		const table = rows(checker, symbol, source);
		if (table.length === 0) {
			// A list of literals in the order it was written; anything else as TypeScript prints it.
			const type = checker.getDeclaredTypeOfSymbol(symbol);
			aliases[exported.getName()] =
				literals(checker, symbol) ?? checker.typeToString(type, source, FORMAT);
			continue;
		}
		tables[exported.getName()] = table;
		descriptions[exported.getName()] = ts
			.displayPartsToString(symbol.getDocumentationComment(checker))
			.trim();
	}
	const files = program
		.getSourceFiles()
		.map((sourceFile) => sourceFile.fileName)
		.filter((name) => !external(name));
	return { tables, descriptions, files, values, aliases, codes };
}

const REPORT = fileURLToPath(new URL('../../../packages/sveltier/api.md', import.meta.url));
const TOKENS = fileURLToPath(
	new URL('../../../packages/sveltier/dist/styles/tokens.css', import.meta.url)
);

/** The names of the shared scale every theme uses, as `tokens.css` declares them. */
function tokenNames(css = readFileSync(TOKENS, 'utf8')): string[] {
	return [...new Set(Array.from(css.matchAll(/(--sv-[\w-]+)\s*:/g), ([, name]) => name!))];
}
const byName = (a: string, b: string) => a.localeCompare(b, 'en');

/**
 * The public API as one Markdown file: every value the package exports with its type, every
 * exported type with its props, their types, defaults and whether they are required, the CSS
 * custom properties of the shared scale and the error codes. No descriptions, so it changes only
 * when the API does. It is committed, and CI fails when it differs from the build: a change to it
 * is a change to the API, which a changeset describes, and a name that goes away needs a major.
 */
export function apiReport(
	api: Pick<Extracted, 'tables' | 'values' | 'aliases' | 'codes'> = extract(),
	tokens: string[] = tokenNames()
): string {
	const lines = [
		'# @sveltier/ui API report',
		'',
		'Written by the docs build from the declarations in `dist`. Do not edit it by hand: rebuild',
		'(`pnpm build`) and commit it. A change here is a change to the public API.',
		'',
		'## Values',
		''
	];
	for (const name of Object.keys(api.values).sort(byName)) {
		lines.push(`- \`${name}\`: \`${api.values[name]!.replace(/\s+/g, ' ')}\``);
	}
	lines.push('', '## Type aliases', '');
	for (const name of Object.keys(api.aliases).sort(byName)) {
		lines.push(`- \`${name}\`: \`${api.aliases[name]!.replace(/\s+/g, ' ')}\``);
	}
	lines.push('', '## Types');
	for (const name of Object.keys(api.tables).sort(byName)) {
		lines.push('', `### ${name}`, '');
		for (const row of api.tables[name]!) {
			const fallback = row.default ? ` = \`${row.default}\`` : '';
			const required = row.required ? ' (required)' : '';
			lines.push(`- \`${row.name}\`${required}: \`${row.type.replace(/\s+/g, ' ')}\`${fallback}`);
		}
	}
	// Names only: a value of the scale may be retuned; the theme contract and the colours are
	// listed above, in THEME_VARIABLES, INTENT_COLORS and NEUTRAL_COLORS.
	lines.push('', '## CSS custom properties', '');
	const numeric = (a: string, b: string) => a.localeCompare(b, 'en', { numeric: true });
	for (const name of [...tokens].sort(numeric)) lines.push(`- \`${name}\``);
	lines.push('', '## Error codes', '');
	for (const code of Object.keys(api.codes).sort(byName)) {
		const { kind, title } = api.codes[code]!;
		lines.push(`- \`${code}\` (${kind}): ${title}`);
	}
	return `${lines.join('\n')}\n`;
}

/** Every exported interface and type alias of the package, by name. */
export function extractApi(file = entry): Record<string, ApiRow[]> {
	return extract(file).tables;
}

const ALL = 'virtual:sveltier-api';

export function sveltierApi(): Plugin {
	// Building the type program takes a moment, so it is built once and again only when the
	// package's declarations change (the dev script rebuilds them in watch mode).
	let api: Extracted | undefined;
	let building = false;
	return {
		name: 'sveltier-api',
		configResolved(config) {
			building = config.command === 'build' && !config.build.watch;
		},
		resolveId: (id) => (id === ALL || id.startsWith(PREFIX) ? `\0${id}` : undefined),
		load(id) {
			if (!id.startsWith(`\0${ALL}`)) return;
			const name = id.slice(`\0${PREFIX}`.length);
			// The dev script's watcher starts with a full rebuild of the package, and types read in
			// the middle of it lack some exports: a missing name reads the declarations again.
			if (!api || (id !== `\0${ALL}` && !api.tables[name])) api = extract();
			for (const file of api.files) this.addWatchFile(file);
			// Every table at once, for the machine-readable docs built on the server.
			if (id === `\0${ALL}`) {
				return [
					`export const tables = ${JSON.stringify(api.tables)};`,
					`export const descriptions = ${JSON.stringify(api.descriptions)};`
				].join('\n');
			}
			const table = api.tables[name];
			if (!table) throw new Error(`[sveltier-api] The package exports no type named ${name}.`);
			return `export default ${JSON.stringify(table)};`;
		},
		watchChange(id) {
			if (api?.files.includes(id)) api = undefined;
		},
		// A production build writes the API report next to the package.
		buildEnd() {
			if (building) writeFileSync(REPORT, apiReport(api ?? extract()));
		}
	};
}
