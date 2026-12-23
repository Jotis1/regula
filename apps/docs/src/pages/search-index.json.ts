// Índice de la búsqueda (Ctrl+K): páginas, componentes, tokens e iconos, generado en el build desde las
// mismas fuentes que la web. La isla de búsqueda lo descarga al abrirse; el texto completo lo pone Pagefind.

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
	// Como en el diseño (Search.dc.html), la descripción de un componente es su grupo del catálogo
	const groupLabel = (name: string) => {
		const group = groupOf(name);
		return group && (group.stream ? `Stream - ${group.label}` : group.label);
	};
	const description = (href: string) =>
		standards.find((a) => `/standards/${a.id}/` === href)?.data.description;

	const entries: SearchEntry[] = [
		...nav.flatMap((section) =>
			section.items.map((item) => ({
				group: "pages" as const,
				label: item.label,
				description: description(item.href) ?? section.title,
				href: item.href,
			})),
		),
		...components
			.map((c) => ({
				group: "components" as const,
				label: labelOf(c.data.name),
				description: groupLabel(c.data.name) ?? c.data.description,
				href: `/components/${c.id}/`,
				// La descripción de la ficha sigue siendo buscable aunque ya no se muestre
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
