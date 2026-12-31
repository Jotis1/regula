// Index of the search (Ctrl+K): pages, components, tokens and icons, generated in the build from the same sources as
// the site. The search island downloads it when it opens; Pagefind provides the full text.

import { radius, shadows, spacing } from "@jotis-me/tokens";
import tokensSource from "@jotis-me/tokens/tokens.json";
import type { APIRoute } from "astro";
import { iconEntries, type SearchEntry, tokenEntries } from "../../features/search/entries";
import { COMPONENT_KEYWORDS, groupOf, labelOf, slugOf } from "../../lib/catalog";
import { contentOf } from "../../lib/content";
import { galleryEntries } from "../../lib/gallery-entries";
import { hrefIn, inEveryLang, langIn } from "../../lib/i18n";
import { textsOf } from "../../lib/i18n/texts";
import { GALLERIES, iconsJson } from "../../lib/icons-json";
import { hrefOf } from "../../lib/standards";
import { radiusRows, shadowRows, spacingRows, utilityFor } from "../../lib/tokens";
import { type TokensSource, tokensJson } from "../../lib/tokens-json";
import { named, nav } from "../../nav";

export const getStaticPaths = () => inEveryLang();

export const GET: APIRoute = async ({ site, params }) => {
	const lang = langIn(params);
	const { nav: names, shell } = textsOf(lang);
	const t = shell.index;
	const components = await contentOf("components", lang);
	// The same tokens and icons as `/tokens.json` and `/icons.json`, so the search finds what the MCP finds
	const rowUtility = new Map(
		[...spacingRows(spacing), ...radiusRows(radius), ...shadowRows(shadows)].map((r) => [
			r.name,
			r.utility,
		]),
	);
	const galleries = Object.fromEntries(GALLERIES.map((kind) => [kind, galleryEntries(kind, lang)]));
	const standards = await contentOf("standards", lang);
	// As in the design (Search.dc.html), the description of a component is its group in the catalog
	const groupLabel = (name: string) => {
		const group = groupOf(name);
		return group && names.groups[group.id].label;
	};
	const description = (href: string) =>
		standards.find((a) => `/standards/${a.id}/` === href)?.data.description;

	const entries: SearchEntry[] = [
		...nav.flatMap((section) =>
			section.items.map((item) => ({
				group: "pages" as const,
				label: named(item, names).label,
				description: description(item.href) ?? names.sections[section.id],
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
		...tokenEntries(
			tokensJson(tokensSource as unknown as TokensSource, "", lang).tokens,
			t.tokens,
			(token) => (token.category === "color" ? utilityFor(token.name) : rowUtility.get(token.name)),
		),
		// Each rule is findable by its ID or by what it says
		...standards.flatMap((area) =>
			area.data.rules.map((rule) => ({
				group: "standards" as const,
				label: `${rule.id} - ${rule.title}`,
				description: `${names.sections.standards} - ${area.data.title}`,
				href: hrefOf(area.id, rule.id),
				keywords: `${rule.statement} ${rule.rationale}`,
			})),
		),
		...iconEntries(
			iconsJson(galleries as Parameters<typeof iconsJson>[0], "", (site as URL).href, lang).entries,
			t.icons,
		),
	];
	const inLang = entries.map((e) => {
		const [path = "", anchor] = e.href.split("#");
		return { ...e, href: hrefIn(lang, path) + (anchor ? `#${anchor}` : "") };
	});
	return new Response(JSON.stringify(inLang), { headers: { "Content-Type": "application/json" } });
};
