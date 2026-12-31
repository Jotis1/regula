// The examples in English (design D2 of site-in-english). An example is written once, in Spanish, and stays readable:
// `?en` in its import puts in its texts from a dictionary, `i18n/en/examples/<its path>.json`. The same dictionary
// translates the starting point of the component and the code that is copied, so the three say the same.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import ts from "typescript";
import type { Lang } from "./i18n/index.ts";

export type Texts = Record<string, string>;

// The build runs in apps/docs, and it moves the modules: their own folder is not the one of the source
const SRC = join(process.cwd(), "src");
const FOLDER = join(SRC, "lib/i18n/en/examples");
const slashes = (path: string) => path.replaceAll("\\", "/");

/** Where the dictionary of a file of `src/` is. */
export const dictionaryPath = (file: string) =>
	join(FOLDER, slashes(relative(SRC, file)).replace(/\.\w+$/, ".json"));

const read = (path: string): Texts => JSON.parse(readFileSync(path, "utf8"));

/** The texts that several examples have: they say the same in all of them. */
export const commonTexts = () => read(join(FOLDER, "common.json"));

/** What the dictionary of a file of `src/` has of its own, or nothing if there is none. */
export function ownTexts(file: string): Texts | undefined {
	const path = dictionaryPath(file);
	return existsSync(path) ? read(path) : undefined;
}

/** The dictionary of a file of `src/`, with the common texts, or nothing if it has none. */
export function dictionaryOf(file: string): Texts | undefined {
	const own = ownTexts(file);
	return own && { ...commonTexts(), ...own };
}

/** The dictionary of a component: its interactive example and its starting point. */
export const textsOfComponent = (name: string) => dictionaryOf(join(SRC, `features/playground/${name}.tsx`));

const has = (texts: Texts, key: string) => Object.hasOwn(texts, key);
const NAME = /[\p{L}_$][\p{L}\p{N}_$]*/gu;
/** A text that is code: a line of an option, or a whole block. */
export const isCode = (text: string) => /^\t|[{}<>]|": |=>|^[[\](),;]+$|"$/.test(text.trimEnd());

/** What can be read inside a code: its strings, what goes between tags, the comments and the lines that are only text. */
const PIECE =
	/"([^"\n]+)"|(?<=>)([^<>{}"\n]+)(?=<)|((?<=^\/\/ ).+|(?<=^\t*)[^\t\s<>{}"=()[\];,/][^<>{}"=()[\];\n]*)$/gmu;

/** The texts inside a code, without the names. */
export const piecesOfCode = (code: string) =>
	[...code.matchAll(PIECE)].map((m) => (m[1] ?? m[2] ?? m[3] ?? "").trim()).filter(Boolean);

function codeInEnglish(code: string, texts: Texts): string {
	let out = "";
	let at = 0;
	const names = (part: string) => part.replace(NAME, (n) => (has(texts, n) ? (texts[n] as string) : n));
	for (const m of code.matchAll(PIECE)) {
		const text = (m[1] ?? m[2] ?? m[3]) as string;
		const key = text.trim();
		out += names(code.slice(at, m.index));
		out += has(texts, key) ? m[0].replace(key, () => texts[key] as string) : m[0];
		at = m.index + m[0].length;
	}
	return out + names(code.slice(at));
}

/** A text in English: whole, or piece by piece if it is code. */
export const inEnglishText = (text: string, texts: Texts): string => {
	if (has(texts, text)) return texts[text] as string;
	return isCode(text) ? codeInEnglish(text, texts) : text;
};

/** A value with its texts and its own names in English. The caption of an example is a sentence of the card, which brings its own. */
export function inEnglish<T>(value: T, texts: Texts): T {
	if (typeof value === "string") return inEnglishText(value, texts) as T;
	if (Array.isArray(value)) return value.map((v) => inEnglish(v, texts)) as T;
	if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype)
		return Object.fromEntries(
			Object.entries(value).map(([k, v]) => [
				has(texts, k) ? texts[k] : k,
				k === "caption" && "specimens" in value ? v : inEnglish(v, texts),
			]),
		) as T;
	return value;
}

export interface Found {
	kind: "string" | "plain" | "template" | "jsx" | "name";
	text: string;
	start: number;
	end: number;
	/** In an attribute: its quotes do not escape like the ones of a string. */
	attribute?: boolean;
	/** The attribute or the property that it goes in. */
	of?: string;
}

/** The texts and the names of a source, in order. */
export function textsIn(source: string, file = "example.tsx"): Found[] {
	const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
	const found: Found[] = [];
	const visit = (node: ts.Node, of?: string): void => {
		if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node) || ts.isLiteralTypeNode(node))
			return;
		const at = { start: node.getStart(tree), end: node.getEnd(), of };
		if (ts.isJsxText(node)) {
			const text = node.text.trim();
			const start = node.getFullStart() + node.text.indexOf(text);
			if (text)
				found.push({ kind: "jsx", text: text.replace(/\s+/g, " "), start, end: start + text.length });
			return;
		}
		if (ts.isStringLiteral(node))
			found.push({ kind: "string", text: node.text, attribute: ts.isJsxAttribute(node.parent), ...at });
		else if (ts.isNoSubstitutionTemplateLiteral(node))
			found.push({ kind: "plain", text: node.text, ...at });
		else if (ts.isTemplateExpression(node))
			found.push({ kind: "template", text: source.slice(at.start + 1, at.end - 1), ...at });
		else if (ts.isIdentifier(node)) found.push({ kind: "name", text: node.text, ...at });
		const inside =
			of !== "imports" && (ts.isJsxAttribute(node) || ts.isPropertyAssignment(node))
				? node.name.getText(tree)
				: of;
		ts.forEachChild(node, (child) => visit(child, inside));
	};
	visit(tree);
	return found;
}

/** The source of an example with its texts in English. */
export function sourceInEnglish(source: string, texts: Texts): string {
	let out = "";
	let at = 0;
	for (const { kind, text, start, end, attribute } of textsIn(source)) {
		const english =
			kind === "name" ? (has(texts, text) ? texts[text] : text) : inEnglishText(text, texts);
		// Inside a template that is already translated
		if (english === undefined || english === text || start < at) continue;
		out += source.slice(at, start);
		if (kind === "plain") out += `\`${english.replace(/[\\`]|\$\{/g, "\\$&")}\``;
		else if (kind === "template") out += `\`${english}\``;
		else if (kind === "string") {
			const quoted = JSON.stringify(english);
			out += attribute && /["\\]/.test(english) ? `{${quoted}}` : quoted;
		} else out += english;
		at = end;
	}
	return out + source.slice(at);
}

/** The source of an example, as the page in that language shows it. */
export function exampleSource(file: string, lang: Lang): string {
	const path = join(SRC, file);
	const source = readFileSync(path, "utf8");
	return lang === "en" ? sourceInEnglish(source, dictionaryOf(path) ?? {}) : source;
}

/** Vite: `?en` in the import of a file of `src/` gives it in English, with the ones it uses that have a dictionary. */
export const examplesInEnglish = () => ({
	name: "regula-examples-in-english",
	enforce: "pre" as const,
	transform(this: { addWatchFile(file: string): void }, code: string, id: string) {
		if (!id.endsWith("?en")) return;
		const file = id.slice(0, -3);
		const texts = dictionaryOf(file);
		if (!texts) return;
		this.addWatchFile(dictionaryPath(file));
		return sourceInEnglish(code, texts).replace(/ from "(\.[^"?]+)"/g, (all, path: string) =>
			existsSync(dictionaryPath(join(dirname(file), `${path.replace(/\.tsx?$/, "")}.tsx`)))
				? ` from "${path}?en"`
				: all,
		);
	},
});
