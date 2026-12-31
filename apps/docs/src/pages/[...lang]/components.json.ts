// Every component as JSON, from the same collection as the pages (spec mcp-server, «Datos públicos en JSON»).
import { join } from "node:path";
import react from "@jotis-me/react/package.json";
import type { APIRoute } from "astro";
import { published } from "../../features/mcp/contract";
import { type ComponentEntry, componentsJson } from "../../lib/components-json";
import { contentOf } from "../../lib/content";
import { inEveryLang, langIn } from "../../lib/i18n";
import { nativeOf, propsOf } from "../../lib/props";
import { snippetsOf } from "../../lib/snippets";
import { typesOf } from "../../lib/types";

export const getStaticPaths = () => inEveryLang();

export const GET: APIRoute = async ({ site, params }) => {
	const lang = langIn(params);
	const pages = await contentOf("components", lang);
	const entries = pages.map((p) => ({ id: p.id, data: p.data, body: p.body }));
	// The build runs in apps/docs: the props come from the component's source, as in its page
	const sourceOf = (e: ComponentEntry) =>
		join(process.cwd(), "../..", e.data.source ?? `packages/react/src/components/${e.data.name}.tsx`);
	return Response.json(
		published(
			componentsJson(
				entries,
				{
					propsOf: (e) => propsOf(sourceOf(e), e.data.name),
					typesOf,
					nativeOf: (e) => nativeOf(sourceOf(e), e.data.name),
					snippetsOf,
				},
				react.version,
				(site as URL).href,
				lang,
			),
		),
	);
};
