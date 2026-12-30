// Index of the search (Ctrl+K): pages, components, tokens and icons, generated in the build from the same sources as
// the site. The search island downloads it when it opens; Pagefind provides the full text.

import { getCollection } from "astro:content";
import { radius, shadows, spacing } from "@jotis-me/tokens";
import tokensSource from "@jotis-me/tokens/tokens.json";
import type { APIRoute } from "astro";
import { iconEntries, type SearchEntry, tokenEntries } from "../features/search/entries";
import { COMPONENT_KEYWORDS, groupOf, labelOf, slugOf } from "../lib/catalog";
import { galleryEntries } from "../lib/gallery-entries";
import { GALLERIES, iconsJson } from "../lib/icons-json";
import { hrefOf } from "../lib/standards";
import { radiusRows, shadowRows, spacingRows, utilityFor } from "../lib/tokens";
import { type TokensSource, tokensJson } from "../lib/tokens-json";
import { nav } from "../nav";

export const GET: APIRoute = async ({ site }) => {
	const components = await getCollection("components");
	// The same tokens and icons as `/tokens.json` and `/icons.json`, so the search finds what the MCP finds
	const rowUtility = new Map(
		[...spacingRows(spacing), ...radiusRows(radius), ...shadowRows(shadows)].map((r) => [
			r.name,
			r.utility,
		]),
	);
	const galleries = Object.fromEntries(GALLERIES.map((kind) => [kind, galleryEntries(kind)]));
	const standards = await getCollection("standards");
	// As in the design (Search.dc.html), the description of a component is its group in the catalog
	const groupLabel = (name: string) => groupOf(name)?.label;
	const description = (href: string) =>
		standards.find((a) => `/standards/${a.id}/` === href)?.data.description;

	const entries: SearchEntry[] = [
		...nav.flatMap((section) =>
			section.items.map((item) => ({
				group: "pages" as const,
				label: item.label,
				description: description(item.href) ?? section.title,
				href: item.href,
				keywords: item.keywords,
			})),
		),
		...components
			.map((c) => ({
				group: "components" as const,
				label: labelOf(c.data.name),
				description: groupLabel(c.data.name) ?? c.data.description,
				href: `/components/${c.id}/`,
				// The description of the card can still be searched even though it is no longer shown
				keywords: [c.data.name, COMPONENT_KEYWORDS[slugOf(c.data.name)], c.data.description]
					.filter(Boolean)
					.join(" "),
			}))
			.sort((a, b) => a.label.localeCompare(b.label)),
		...tokenEntries(tokensJson(tokensSource as unknown as TokensSource, "").tokens, (t) =>
			t.category === "color" ? utilityFor(t.name) : rowUtility.get(t.name),
		),
		// Each rule is findable by its ID or by what it says
		...standards.flatMap((area) =>
			area.data.rules.map((rule) => ({
				group: "standards" as const,
				label: `${rule.id} - ${rule.title}`,
				description: `Normas - ${area.data.title}`,
				href: hrefOf(area.id, rule.id),
				keywords: `${rule.statement} ${rule.rationale}`,
			})),
		),
		...iconEntries(
			iconsJson(galleries as Parameters<typeof iconsJson>[0], "", (site as URL).href).entries,
		),
	];
	return new Response(JSON.stringify(entries), { headers: { "Content-Type": "application/json" } });
};
