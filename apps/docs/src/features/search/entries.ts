// Entries of the site search and how they are sorted. Without browser dependencies: it is tested with Vitest.
import { fold } from "../../lib/fold";
import { type GalleryKind, kebab } from "../../lib/gallery";
import type { FlatToken, TokenCategory } from "../../lib/tokens-json";

export type SearchGroup = "pages" | "components" | "tokens" | "icons" | "standards" | "text";

export interface SearchEntry {
	group: SearchGroup;
	label: string;
	description?: string;
	href: string;
	/** More text to find it by (it is not shown). */
	keywords?: string;
}

/** Order and name of the groups in the menu. */
export const GROUPS: [SearchGroup, string][] = [
	["pages", "Páginas"],
	["components", "Componentes"],
	["tokens", "Tokens"],
	["icons", "Iconos"],
	["standards", "Normas"],
	["text", "En el texto"],
];

const LIMIT: Record<SearchGroup, number> = {
	pages: 8,
	components: 8,
	tokens: 6,
	icons: 6,
	standards: 6,
	text: 6,
};

// Typed by category: a category added to `/tokens.json` does not compile until it has its page here.
const TOKEN_PAGE: Record<TokenCategory, [title: string, href: string]> = {
	color: ["Color", "/standards/color/"],
	type: ["Tipografía", "/standards/typography/"],
	spacing: ["Espaciado y radios", "/standards/layout/"],
	radius: ["Espaciado y radios", "/standards/layout/"],
	width: ["Anchos", "/standards/layout/"],
	shadow: ["Sombras", "/standards/states/"],
	blur: ["Desenfoques", "/standards/states/"],
};

/** The tokens of `/tokens.json` as search entries. `utility` gives the Tailwind class a token is used with, if it has one. */
export function tokenEntries(
	tokens: readonly FlatToken[],
	utility: (token: FlatToken) => string | undefined = () => undefined,
): SearchEntry[] {
	return tokens.map((t) => {
		const [title, href] = TOKEN_PAGE[t.category as TokenCategory];
		const size =
			typeof t.value === "object" && "fontSize" in t.value
				? `${t.value.fontSize}/${t.value.lineHeight}`
				: "";
		const label = utility(t) ?? t.name;
		return {
			group: "tokens",
			label,
			description: [title, size, t.usage].filter(Boolean).join(" - "),
			href,
			// Only what the label does not already say: the index is downloaded whole
			keywords: label === t.name ? undefined : t.name,
		};
	});
}

const GALLERY_NOUN: Record<GalleryKind, string> = {
	icons: "Icono de Untitled UI",
	flags: "Bandera",
	files: "Icono de tipo de archivo",
	payments: "Método de pago",
	cursors: "Cursor",
};

/** The entries of `/icons.json` as search entries: each opens its gallery with the icon chosen, on this same origin. */
export function iconEntries(
	icons: readonly { gallery: GalleryKind; name: string; title: string | null; url: string }[],
): SearchEntry[] {
	return icons.map((e) => {
		const { pathname, search } = new URL(e.url);
		const label = e.title ?? e.name;
		const keywords = [...new Set([e.name, kebab(e.name)])]
			.filter((k) => fold(k) !== fold(label))
			.join(" ");
		return {
			group: "icons",
			label,
			description: GALLERY_NOUN[e.gallery],
			href: pathname + search,
			keywords: keywords || undefined,
		};
	});
}

/**
 * 0 equal - 1 starts with - 2 contains (in the label) - 3 all the words, in any order, among the label, the description
 * and the keywords - -1 nothing.
 */
function score(entry: SearchEntry, needle: string, words: readonly string[]): number {
	const label = fold(entry.label);
	if (label === needle) return 0;
	if (label.startsWith(needle)) return 1;
	if (label.includes(needle)) return 2;
	const haystack = `${label} ${fold(`${entry.description ?? ""} ${entry.keywords ?? ""}`)}`;
	if (words.every((w) => haystack.includes(w))) return 3;
	return -1;
}

/**
 * The groups that are seen for what is typed: without text, only the pages; with text, the entries that match, from
 * best to worst, and the full text results (`text`) that do not repeat an entry already visible.
 */
export function searchGroups(
	entries: SearchEntry[],
	query: string,
	text: SearchEntry[] = [],
): { group: SearchGroup; label: string; entries: SearchEntry[] }[] {
	const needle = fold(query.trim());
	const found = new Map<SearchGroup, SearchEntry[]>();
	if (!needle)
		found.set(
			"pages",
			entries.filter((e) => e.group === "pages"),
		);
	else {
		const words = needle.split(/\s+/);
		const ranked = entries
			.map((entry, i) => ({ entry, s: score(entry, needle, words), i }))
			.filter((r) => r.s >= 0)
			.sort((a, b) => a.s - b.s || a.i - b.i);
		for (const { entry } of ranked) found.set(entry.group, [...(found.get(entry.group) ?? []), entry]);
		const shown = new Set(
			[...found.values()].flatMap((list) =>
				list.slice(0, LIMIT[list[0]?.group ?? "text"]).map((e) => e.href),
			),
		);
		found.set(
			"text",
			text.filter((e) => !shown.has(e.href)),
		);
	}
	return GROUPS.map(([group, label]) => ({
		group,
		label,
		entries: (found.get(group) ?? []).slice(0, LIMIT[group]),
	})).filter((g) => g.entries.length > 0);
}

/** Removes the HTML tags from the Pagefind excerpt (`<mark>`) and leaves the text. */
export const plain = (html: string) =>
	html
		.replace(/<[^>]*>/g, "")
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/\s+/g, " ")
		.trim();
