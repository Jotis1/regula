// The reference of a standards area, as text (spec mcp-server, «Referencia en JSON»): the sections of its MDX and the
// ones the token tables add, for `/standards.json`, the MCP and the README of the artifact.
import { mdxToMdast } from "satteri";
import { CONTRAST_EXCEPTIONS, exceptionOver, exceptionRatio } from "./contrast-exceptions";
import { fill, hrefIn, type Lang } from "./i18n";
import { textsOf } from "./i18n/texts";
import { usageIn } from "./token-usage";

export interface ReferenceEntry {
	/** The area it belongs to. */
	id: string;
	/** The file as written, without its frontmatter. */
	body?: string | undefined;
	/** Path of the file, for the errors. */
	filePath?: string | undefined;
}

export interface ReferenceSection {
	title: string;
	url: string;
	/** Markdown. */
	text: string;
}

export interface ReferenceDeps {
	/** The anchors of the `##` of the page, in order: the ones the page itself carries. */
	anchorsOf: (id: string) => string[];
	/** The sections the token tables add at the end of the page. */
	tokenSectionsOf: (id: string) => { slug: string; text: string; category: string }[];
}

/** The part of an mdast node this reads. */
interface Node {
	type: string;
	value?: string;
	/** Language of a code block. */
	lang?: string | null;
	depth?: number;
	ordered?: boolean;
	url?: string;
	name?: string | null;
	children?: Node[];
}

/** What the components of a reference say, as Markdown. One that is not here stops the build. */
const TEXT: Record<string, (lang: Lang) => string> = {
	ContrastExceptions: (lang) => {
		const t = textsOf(lang).tokens.exceptions;
		return CONTRAST_EXCEPTIONS.map((e) => {
			const over = exceptionOver(e, t);
			const ratios = fill(t.line, {
				light: exceptionRatio(e, "light", lang),
				dark: exceptionRatio(e, "dark", lang),
			});
			return `- \`${e.name}\`${over ? ` ${over}` : ""} (${ratios}): ${usageIn(lang, e.how)}`;
		}).join("\n");
	},
	TokenExplorer: (lang) => textsOf(lang).tokens.reference.colors,
};

/** The nodes that are part of a line of text. */
const INLINE = new Set([
	"text",
	"inlineCode",
	"strong",
	"emphasis",
	"link",
	"mdxJsxTextElement",
	"mdxTextExpression",
]);
const isComment = (source: string) => /^\s*\/\*[\s\S]*\*\/\s*$/.test(source);
const squash = (text: string) => text.replace(/\s+/g, " ").trim();

/** Reads one page: the text before the first `##` and one block of Markdown per `##`. */
function read(tree: Node, where: string, lang: Lang) {
	const unknown = (what: string) =>
		new Error(
			`${where}: ${what}. Say in src/lib/standards-reference.ts what text it adds, so /standards.json does not lose it`,
		);

	/** The lines a JSX element adds, each one a block of its own. */
	function jsx(node: Node): string[] {
		const name = node.name ?? "";
		// A plain HTML element (or a fragment): whatever text it has inside is kept
		if (!/^[A-Z]/.test(name)) {
			const children = node.children ?? [];
			if (!children.every((child) => INLINE.has(child.type))) return children.flatMap(block);
			const text = squash(children.map(inline).join(""));
			return text ? [text] : [];
		}
		const text = TEXT[name];
		if (text) return [text(lang)];
		throw unknown(`<${name}> is not classified`);
	}

	function inline(node: Node): string {
		const inner = () => (node.children ?? []).map(inline).join("");
		switch (node.type) {
			case "text":
				return node.value ?? "";
			case "inlineCode":
				return `\`${node.value}\``;
			case "strong":
				return `**${inner()}**`;
			case "emphasis":
				return `_${inner()}_`;
			case "link":
				return `[${inner()}](${node.url})`;
			case "paragraph":
				return inner();
			case "mdxJsxTextElement":
			case "mdxJsxFlowElement":
				return jsx(node).join(" ");
			case "mdxTextExpression":
			case "mdxFlowExpression":
				if (isComment(node.value ?? "")) return "";
		}
		throw unknown(`a \`${node.type}\` node is not handled`);
	}

	function items(node: Node, indent: string): string[] {
		return (node.children ?? []).flatMap((item, index) => {
			const [first, ...rest] = (item.children ?? []).flatMap((child) =>
				child.type === "list" ? items(child, `${indent}  `) : [`${indent}${squash(inline(child))}`],
			);
			const mark = node.ordered ? `${index + 1}.` : "-";
			return [`${indent}${mark} ${(first ?? "").trim()}`, ...rest];
		});
	}

	function table(node: Node): string {
		const rows = (node.children ?? []).map(
			(row) =>
				`| ${(row.children ?? []).map((cell) => squash((cell.children ?? []).map(inline).join(""))).join(" | ")} |`,
		);
		const columns = node.children?.[0]?.children?.length ?? 0;
		return [rows[0], `| ${Array(columns).fill("---").join(" | ")} |`, ...rows.slice(1)].join("\n");
	}

	/** The blocks of Markdown a node becomes; none for an import, a comment or a demo. */
	function block(node: Node): string[] {
		switch (node.type) {
			case "mdxjsEsm":
				return [];
			case "heading":
				return [`${"#".repeat(node.depth ?? 3)} ${squash(inline({ ...node, type: "paragraph" }))}`];
			case "list":
				return [items(node, "").join("\n")];
			case "table":
				return [table(node)];
			case "code":
				return [`\`\`\`${node.lang ?? ""}\n${node.value ?? ""}\n\`\`\``];
			case "mdxJsxFlowElement":
			case "mdxJsxTextElement":
				return jsx(node);
			default: {
				const text = squash(inline(node));
				return text ? [text] : [];
			}
		}
	}

	const intro: string[] = [];
	const sections: { title: string; blocks: string[] }[] = [];
	for (const node of tree.children ?? []) {
		if (node.type === "heading" && node.depth === 2) {
			// The title as plain text, without the marks of its Markdown
			const plain = (n: Node): string => n.value ?? (n.children ?? []).map(plain).join("");
			sections.push({ title: squash(plain(node)), blocks: [] });
			continue;
		}
		(sections.at(-1)?.blocks ?? intro).push(...block(node));
	}
	return { intro: intro.join("\n\n"), sections };
}

/** The reference of each area that has one: a file, token tables or both. */
export function referencesOf(
	areas: readonly string[],
	entries: readonly ReferenceEntry[],
	deps: ReferenceDeps,
	site: string,
	lang: Lang = "es",
): Map<string, ReferenceSection[]> {
	const references = new Map<string, ReferenceSection[]>();
	for (const entry of entries)
		if (!areas.includes(entry.id))
			throw new Error(`${entry.filePath ?? entry.id}: no area has this name`);
	for (const id of areas) {
		const url = new URL(hrefIn(lang, `/standards/${id}/`), site).href;
		const entry = entries.find((e) => e.id === id);
		const where = entry?.filePath ?? id;
		const { intro, sections } = read(mdxToMdast(entry?.body ?? "") as unknown as Node, where, lang);
		if (intro) throw new Error(`${where}: the text before the first \`##\` has no section to go in`);
		const anchors = deps.anchorsOf(id);
		if (anchors.length !== sections.length)
			throw new Error(
				`${where}: ${sections.length} \`##\` sections were read but the page has ${anchors.length} anchors`,
			);
		const reference = [
			...sections.map((section, index) => ({
				title: section.title,
				url: `${url}#${anchors[index]}`,
				text: section.blocks.join("\n\n"),
			})),
			...deps.tokenSectionsOf(id).map((section) => ({
				title: section.text,
				url: `${url}#${section.slug}`,
				text: fill(textsOf(lang).tokens.reference.section, { category: section.category }),
			})),
		];
		if (reference.length) references.set(id, reference);
	}
	return references;
}
