// The public JSON `/components.json` (spec mcp-server, «Datos públicos en JSON»): every component with its group,
// its card, its props, the types those props use, the native attributes it forwards and its Next and Astro snippets. It
// receives `propsOf`, `typesOf`, `nativeOf` and `snippetsOf` so a test can run it
// without reading the source files; the endpoint passes the real ones.
import { COMPONENT_GROUPS } from "./catalog";
import { hrefIn, type Lang } from "./i18n";
import { textsOf } from "./i18n/texts";
import type { NativeTarget, PropRow } from "./props";
import type { TypeRow } from "./types";

export interface ComponentEntry {
	/** File name without extension: the last segment of `/components/<slug>/`. */
	id: string;
	data: {
		name: string;
		description: string;
		interactive: boolean;
		astroNote?: string;
		source?: string;
	};
	/** The card of the guide, as written in the Markdown file. */
	body?: string | undefined;
}

export interface ComponentDeps {
	propsOf: (entry: ComponentEntry) => PropRow[];
	typesOf: (props: PropRow[]) => TypeRow[];
	nativeOf: (entry: ComponentEntry) => NativeTarget[];
	snippetsOf: (
		name: string,
		interactive: boolean,
		props: PropRow[],
		lang: Lang,
	) => { next: string; astro: string };
}

/** Group of each component name; a test checks every component is in exactly one group. */
function groupOfName(name: string) {
	return COMPONENT_GROUPS.find((g) => g.components.includes(name));
}

export function componentsJson(
	entries: readonly ComponentEntry[],
	deps: ComponentDeps,
	version: string,
	site: string,
	lang: Lang = "es",
) {
	const names = textsOf(lang).nav.groups;
	const components = entries
		.map((entry) => {
			const { name, description, interactive, astroNote } = entry.data;
			const group = groupOfName(name);
			const props = deps.propsOf(entry);
			const { next, astro } = deps.snippetsOf(name, interactive, props, lang);
			return {
				name,
				slug: entry.id,
				group: group
					? {
							id: group.id,
							label: names[group.id].label,
							section: group.stream ? "stream" : "components",
						}
					: null,
				description,
				guide: (entry.body ?? "").trim(),
				interactive,
				astroNote: astroNote ?? null,
				props,
				types: deps.typesOf(props),
				native: deps.nativeOf(entry),
				snippets: { next, astro },
				url: new URL(hrefIn(lang, `/components/${entry.id}/`), site).href,
			};
		})
		.sort((a, b) => a.name.localeCompare(b.name, "en"));
	// Groups in the order of the site, so a client can list them as the guide does
	const groups = COMPONENT_GROUPS.map(({ id, stream, components }) => ({
		id,
		...names[id],
		// Kept in the contract: the site has no Stream section any more, but clients read this field
		section: stream ? "stream" : "components",
		components: [...components],
	}));
	return { version, groups, components };
}
