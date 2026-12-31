// Every standard as JSON, from the same collection as the pages (spec engineering-standards, «Normas en JSON»).
import { getCollection, render } from "astro:content";
import react from "@jotis-me/react/package.json";
import { type } from "@jotis-me/tokens";
import type { APIRoute } from "astro";
import { published } from "../../features/mcp/contract";
import { contentOf } from "../../lib/content";
import { inEveryLang, langIn } from "../../lib/i18n";
import { standardsJson } from "../../lib/standards";
import { referencesOf } from "../../lib/standards-reference";
import { tokenSections } from "../../lib/tokens";

export const getStaticPaths = () => inEveryLang();

export const GET: APIRoute = async ({ site, params }) => {
	const lang = langIn(params);
	const areas = await contentOf("standards", lang);
	const entries = await getCollection(lang === "en" ? "standardsReferenceEn" : "standardsReference");
	// The anchors come from the same `render()` the page uses, so they are not worked out twice
	const anchors = new Map(
		await Promise.all(
			entries.map(async (entry) => {
				const { headings } = await render(entry);
				return [entry.id, headings.filter((h) => h.depth === 2).map((h) => h.slug)] as const;
			}),
		),
	);
	const { href } = site as URL;
	const references = referencesOf(
		areas.map((a) => a.id),
		entries,
		{
			anchorsOf: (id) => anchors.get(id) ?? [],
			tokenSectionsOf: (id) => tokenSections(id, type.groups, lang),
		},
		href,
		lang,
	);
	return Response.json(published(standardsJson(areas, react.version, href, references, lang)));
};
