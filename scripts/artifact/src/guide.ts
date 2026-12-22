// README of the artifact (design D6): the design standards of the guide, in its order, as Markdown. Each rule goes with
// what its examples say; the drawings stay on the web. The reference of each area is read by the same code that writes
// `/standards.json`, which stops at a component it does not know.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { YAML } from "bun";
import { STANDARD_AREAS } from "../../../apps/docs/src/lib/catalog";
import { area as areaSchema, LEVEL_LABEL, type StandardRule } from "../../../apps/docs/src/lib/standards";
import { referencesOf } from "../../../apps/docs/src/lib/standards-reference";
import { DOCS } from "./paths";

/** The areas a design needs; with a list, only those rules of the area. */
const AREAS: Record<string, true | readonly string[]> = {
	content: true,
	color: true,
	typography: true,
	layout: true,
	states: true,
	iconography: true,
	backgrounds: true,
	brand: true,
	stream: true,
	print: true,
	components: true,
	accessibility: ["ACC-004", "ACC-005", "ACC-008", "ACC-009"],
	localization: ["LOC-002"],
};

function ruleToMarkdown(rule: StandardRule): string {
	const { good, bad } = rule.examples;
	return [
		`- **${rule.id}. ${rule.title}.** ${LEVEL_LABEL[rule.level]}. ${rule.statement}`,
		...good.map((e) => `  - Esto sí: ${e.caption}`),
		...bad.map((e) => `  - Esto no: ${e.caption}`),
	].join("\n");
}

function readReferences(slugs: string[]) {
	const dir = join(DOCS, "src/content/standards-reference");
	const entries = readdirSync(dir).map((file) => ({
		id: file.replace(/\.mdx$/, ""),
		body: readFileSync(join(dir, file), "utf8").replace(/^---\r?\n---\r?\n/, ""),
		filePath: file,
	}));
	return referencesOf(
		slugs,
		entries,
		{
			// The README has no links to the sections: only their number has to match
			anchorsOf: (id) => entries.find((e) => e.id === id)?.body.match(/^## /gm) ?? [],
			tokenSectionsOf: () => [],
		},
		"https://regula.jotis.me/",
	);
}

export function buildGuide(intro: string): string {
	const slugs = STANDARD_AREAS.map((a) => a.slug).filter((slug) => slug in AREAS);
	const references = readReferences(slugs);
	const sections = slugs.map((slug) => {
		const file = join(DOCS, "src/content/standards", `${slug}.yaml`);
		const area = areaSchema.parse(YAML.parse(readFileSync(file, "utf8")));
		const only = AREAS[slug];
		const rules = area.rules.filter((r) => only === true || only?.includes(r.id));
		// The artifact has its own token files, so a section that only points to the MCP says nothing here
		const reference = (references.get(slug) ?? []).filter((s) => !s.text.includes("`search_tokens`"));
		return [
			`## ${area.title}`,
			area.description,
			rules.map(ruleToMarkdown).join("\n"),
			...reference.map((s) => `### ${s.title}\n\n${s.text}`),
		].join("\n\n");
	});
	return `${intro.trim()}\n\n${sections.join("\n\n")}\n`;
}
