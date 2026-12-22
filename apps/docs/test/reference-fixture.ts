// The references of the standards areas, read from their files, for the tests that run without Astro. The anchors are
// worked out the way the page's processor does (lowercase, no punctuation, hyphens for spaces); that they are the
// page's own is checked against the built site (e2e/standards.spec.ts).
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { type } from "@jotis-me/tokens";
import { STANDARD_AREAS } from "../src/lib/catalog";
import { type ReferenceEntry, referencesOf } from "../src/lib/standards-reference";
import { tokenSections } from "../src/lib/tokens";

const dir = join(import.meta.dirname, "../src/content/standards-reference");
const SITE = "https://regula.jotis.me/";

const anchor = (title: string) =>
	title
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\s-]/gu, "")
		.trim()
		.replace(/\s/g, "-");

export function read(entries: ReferenceEntry[], areas = STANDARD_AREAS.map((a) => a.slug)) {
	const bodies = new Map(entries.map((e) => [e.id, e.body ?? ""]));
	return referencesOf(
		areas,
		entries,
		{
			anchorsOf: (id) =>
				[...(bodies.get(id) ?? "").matchAll(/^## (.+)$/gm)].map((m) => anchor(m[1] as string)),
			tokenSectionsOf: (id) => tokenSections(id, type.groups),
		},
		SITE,
	);
}

export const references = read(
	readdirSync(dir).map((file) => ({
		id: file.replace(/\.mdx$/, ""),
		body: readFileSync(join(dir, file), "utf8").replace(/^---\r?\n---\r?\n/, ""),
		filePath: `src/content/standards-reference/${file}`,
	})),
);
