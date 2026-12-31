// `/mcp`, the only route that runs on the server. astro.config.mjs injects it in the Vercel build (design D2).
import type { APIRoute } from "astro";
import { dataOrigin, loadData } from "./data";
import { handle } from "./server";

export const prerender = false;

export const ALL: APIRoute = ({ request, url }) =>
	handle(request, { load: (lang) => loadData(dataOrigin(url, process.env), lang) });
