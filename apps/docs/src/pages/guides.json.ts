// The guides of `/start/` and the recipes of `/recipes/` as JSON, from the same files as their pages (spec mcp-server,
// «Herramienta de guías» and «Recetas en el MCP»).
import react from "@jotis-me/react/package.json";
import type { APIRoute } from "astro";
import { published } from "../features/mcp/contract";
import { guidesJson } from "../lib/guides-json";

const files = import.meta.glob<string>("../content/{start,recipes}/*.mdx", {
	query: "?raw",
	import: "default",
	eager: true,
});

export const GET: APIRoute = ({ site }) =>
	Response.json(published(guidesJson(files, react.version, (site as URL).href)));
