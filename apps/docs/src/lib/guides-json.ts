// The public JSON `/guides.json` (spec mcp-server, «Herramienta de guías»): the guides of `src/content/start/`, each
// one as Markdown. The text comes from the same `.mdx` that the site paints. Its Markdown stays as written; what is not
// Markdown becomes text here, and what nobody has classified stops the build instead of getting lost.
import { mdxToMdast } from "satteri";
import ts from "typescript";
import { parse } from "yaml";
import regulaFirst from "../../../../.claude/hooks/regula-first.mjs?raw";
import claudeSettings from "../../../../.claude/settings.json?raw";
import mcpConfig from "../../../../.mcp.json?raw";
import { API_VERSION, historyTerms } from "../features/mcp/contract";
import { toolTerms } from "../features/mcp/guide";
import sampleEn from "../features/prose/sample.en.md?raw";
import sample from "../features/prose/sample.md?raw";
import { hrefIn, type Lang } from "./i18n";
import { colorBlock, themeBlock } from "./theme-block";
import { typeScale } from "./type-scale";

/** The part of an mdast node this reads. */
interface Node {
	type: string;
	position: { start: { offset: number }; end: { offset: number } };
	value?: string;
	name?: string | null;
	attributes?: { name?: string; value?: string | { value: string } | null }[];
	children?: Node[];
}

/** What the guides take from the code of the site, by how they write it. Everything else they show is a literal. */
const VALUES: Record<string, (lang: Lang) => unknown> = {
	API_VERSION: () => API_VERSION,
	"historyTerms()": () => historyTerms(),
	'historyTerms("en")': () => historyTerms("en"),
	"colorBlock()": () => colorBlock(),
	'colorBlock("en")': () => colorBlock("en"),
	"themeBlock()": () => themeBlock(),
	'themeBlock("en")': () => themeBlock("en"),
	"toolTerms()": () => toolTerms(),
	'toolTerms("en")': () => toolTerms("en"),
	"mcpConfig.trim()": () => mcpConfig.trim(),
	"regulaFirst.trim()": () => regulaFirst.trim(),
	"claudeSettings.trim()": () => claudeSettings.trim(),
	"sample.rawContent().trim()": (lang) => (lang === "en" ? sampleEn : sample).trim(),
};

/** A block of code, with a fence longer than any inside it. */
function fenced(code: string, language: string): string {
	const longest = Math.max(2, ...[...code.matchAll(/`+/g)].map(([run]) => run.length));
	const fence = "`".repeat(longest + 1);
	return `${fence}${language}\n${code}\n${fence}`;
}

/** What each component of a guide says, as Markdown. */
const TEXT: Record<string, (props: Record<string, unknown>, lang: Lang) => string> = {
	Code: ({ code, language }) => {
		if (!language) throw new Error("<Code> needs its `language`");
		return fenced(String(code), String(language));
	},
	Terms: ({ items }) =>
		(items as { term: string; text: string }[]).map((i) => `- **${i.term}**: ${i.text}`).join("\n"),
	TypeScale: (_, lang) =>
		typeScale(lang)
			.map((s) => `- \`${s.className}\` (${s.size}): ${s.usage}`)
			.join("\n"),
};

const isComment = (source: string) => /^\s*\/\*[\s\S]*\*\/\s*$/.test(source);
const parsed = (code: string) =>
	ts.createSourceFile("guide.ts", code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

function markdown(source: string, url: string, lang: Lang): string {
	const blocks = (mdxToMdast(source) as unknown as Node).children ?? [];
	const constants = new Map<string, ts.Expression>();
	for (const block of blocks)
		if (block.type === "mdxjsEsm")
			for (const statement of parsed(block.value ?? "").statements)
				if (ts.isVariableStatement(statement))
					for (const { name, initializer } of statement.declarationList.declarations)
						if (initializer) constants.set(name.getText(), initializer);

	/** The value of an expression, read from its syntax tree: nothing is run (SEC-015). */
	function evaluate(node: ts.Expression): unknown {
		const known = VALUES[node.getText()];
		if (known) return known(lang);
		if (ts.isStringLiteralLike(node)) return node.text;
		if (ts.isArrayLiteralExpression(node)) return node.elements.map(evaluate);
		if (ts.isObjectLiteralExpression(node))
			return Object.fromEntries(
				node.properties.map((p) => {
					if (!ts.isPropertyAssignment(p)) throw new Error(`\`${p.getText()}\` is not a literal`);
					return [p.name.getText(), evaluate(p.initializer)];
				}),
			);
		const constant = ts.isIdentifier(node) ? constants.get(node.text) : undefined;
		if (constant) return evaluate(constant);
		throw new Error(`\`${node.getText()}\` is not a literal: add it to VALUES`);
	}
	function read(expression: string): unknown {
		const [statement] = parsed(`(${expression})`).statements;
		if (!statement || !ts.isExpressionStatement(statement)) throw new Error(`cannot read ${expression}`);
		return evaluate((statement.expression as ts.ParenthesizedExpression).expression);
	}

	function text(node: Node): string {
		if (node.type === "mdxjsEsm") return "";
		if (/^mdx(Flow|Text)Expression$/.test(node.type))
			return isComment(node.value ?? "") ? "" : String(read(node.value ?? ""));
		if (/^mdxJsx(Flow|Text)Element$/.test(node.type)) {
			const attributes = node.attributes ?? [];
			if (attributes.some((a) => a.name === "data-demo"))
				return `${lang === "en" ? "You can see it at" : "Se ve en"} ${url}`;
			const component = TEXT[node.name ?? ""];
			if (!component)
				throw new Error(
					`<${node.name}> is not classified: add it to TEXT, or \`data-demo\` if it only shows a result`,
				);
			return component(
				Object.fromEntries(
					attributes.map(({ name, value }) => [
						name,
						value && typeof value === "object" ? read(value.value) : value,
					]),
				),
				lang,
			);
		}
		// The Markdown as it is written, with what is not Markdown inside it already as text
		const { start, end } = node.position;
		let out = "";
		let from = start.offset;
		for (const child of node.children ?? []) {
			out += source.slice(from, child.position.start.offset) + text(child);
			from = child.position.end.offset;
		}
		return out + source.slice(from, end.offset);
	}
	return blocks
		.map((block) => text(block).trim())
		.filter(Boolean)
		.join("\n\n");
}

/** `files`: the source of each guide by its path. A new `.mdx` in its folder is a new guide, with nothing to add here. */
export function guidesJson(files: Record<string, string>, version: string, site: string, lang: Lang = "es") {
	const guides = Object.entries(files).map(([path, file]) => {
		const [, folder = "", name = ""] = /([^/]+)\/([^/]+)\.mdx$/.exec(path) ?? [];
		// The recipes that used to be here had another kind: whoever reads the file still finds the field
		const kind = "guide" as const;
		const [, front = "", body = ""] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(file) ?? [];
		const { title, description } = parse(front) as { title: string; description: string };
		const url = new URL(hrefIn(lang, `/${folder}/${name}/`), site).href;
		try {
			return { name, kind, title, description, url, text: markdown(body, url, lang) };
		} catch (error) {
			throw new Error(`${path}: ${(error as Error).message} (src/lib/guides-json.ts)`);
		}
	});
	return { version, guides };
}
