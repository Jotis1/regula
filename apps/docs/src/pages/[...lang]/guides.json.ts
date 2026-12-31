// The guides of `/start/` and the recipes of `/recipes/` as JSON, from the same files as their pages (spec mcp-server,
// «Herramienta de guías» and «Recetas en el MCP»).
import react from "@jotis-me/react/package.json";
import type { APIRoute } from "astro";
import { published } from "../../features/mcp/contract";
import { guidesJson } from "../../lib/guides-json";
import { inEveryLang, langIn } from "../../lib/i18n";

const files = {
	es: import.meta.glob<string>("../../content/{start,recipes}/*.mdx", {
		query: "?raw",
		import: "default",
		eager: true,
	}),
	en: import.meta.glob<string>("../../content/en/{start,recipes}/*.mdx", {
		query: "?raw",
		import: "default",
		eager: true,
	}),
};

export const getStaticPaths = () => inEveryLang();

export const GET: APIRoute = ({ site, params }) => {
	const lang = langIn(params);
	return Response.json(published(guidesJson(files[lang], react.version, (site as URL).href, lang)));
};
