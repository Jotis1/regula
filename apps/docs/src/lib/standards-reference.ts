// The reference of a standards area, as text (spec mcp-server, «Referencia en JSON»): the sections of its MDX and the
// ones the token tables add, for `/standards.json`, the MCP and the README of the artifact.
import { mdxToMdast } from "satteri";
import { type Node, read } from "./foundations-json";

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

/** The reference of each area that has one: a file, token tables or both. */
export function referencesOf(
	areas: readonly string[],
	entries: readonly ReferenceEntry[],
	deps: ReferenceDeps,
	site: string,
): Map<string, ReferenceSection[]> {
	const references = new Map<string, ReferenceSection[]>();
	for (const entry of entries)
		if (!areas.includes(entry.id))
			throw new Error(`${entry.filePath ?? entry.id}: no area has this name`);
	for (const id of areas) {
		const url = new URL(`/standards/${id}/`, site).href;
		const entry = entries.find((e) => e.id === id);
		const where = entry?.filePath ?? id;
		const { intro, sections } = read(mdxToMdast(entry?.body ?? "") as unknown as Node, where);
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
				text: `Los tokens de esta sección están en \`search_tokens\`, categoría \`${section.category}\`.`,
			})),
		];
		if (reference.length) references.set(id, reference);
	}
	return references;
}
