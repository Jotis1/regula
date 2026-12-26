// The changelog as JSON, from the same files as `/changelog/` (spec mcp-server, «Historial en JSON»).
import react from "@jotis-me/react/package.json";
import type { APIRoute } from "astro";
import { published } from "../features/mcp/contract";
import { mergeChangelogs } from "../lib/changelog";
import { changesJson } from "../lib/changes-json";

const files = import.meta.glob<string>("../../../../packages/*/CHANGELOG.md", {
	query: "?raw",
	import: "default",
	eager: true,
});

export const GET: APIRoute = ({ site }) =>
	Response.json(
		published(changesJson(mergeChangelogs(Object.values(files)), react.version, (site as URL).href)),
	);
