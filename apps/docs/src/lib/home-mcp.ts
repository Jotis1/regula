// What the MCP server answers to the three questions of the home. They run at build time, on the same tools and the same
// public JSON files as the server, so the home never shows an old answer.
import type { APIContext, APIRoute } from "astro";
import { loadData, type RegulaData } from "../features/mcp/data";
import { TOOLS } from "../features/mcp/tools";
import { GET as changes } from "../pages/[...lang]/changes.json";
import { GET as components } from "../pages/[...lang]/components.json";
import { GET as guides } from "../pages/[...lang]/guides.json";
import { GET as icons } from "../pages/[...lang]/icons.json";
import { GET as standards } from "../pages/[...lang]/standards.json";
import { GET as tokens } from "../pages/[...lang]/tokens.json";
import { type Lang, pathOf } from "./i18n";

const FILES: Record<string, APIRoute> = {
	"/changes.json": changes,
	"/components.json": components,
	"/guides.json": guides,
	"/icons.json": icons,
	"/standards.json": standards,
	"/tokens.json": tokens,
};

/** A question to the server and its answer, as the agent writes and reads them. */
export interface Asked {
	call: string;
	raw: string;
}
export interface HomeAnswers {
	component: Asked;
	standard: Asked;
	version: Asked;
}

/** Asks `tool` for `value`, its only argument here. It throws if the tool is gone or it cannot answer. */
export function ask(data: RegulaData, tool: string, arg: string, value: string): Asked {
	const result = TOOLS.find((t) => t.name === tool)?.run(data, { limit: 5, [arg]: value });
	if (!result || result.isError)
		throw new Error(`home: ${tool}("${value}") does not answer: ${result?.text}`);
	return { call: `${tool}("${value}")`, raw: result.text };
}

/** The version to update from: the one with news before the last one with news, so there is always something to read. */
export function previousWithNews(versions: RegulaData["changes"]["versions"]): string {
	const news = versions.filter((v) => v.changes.some((c) => c.kind !== "patch"));
	const from = (news[1] ?? versions.at(-1))?.version;
	if (!from) throw new Error("home: the changelog has no versions");
	return from;
}

/** `query` is what the agent searches for, in the language of the page. */
export async function homeAnswers(site: URL, query: string, lang: Lang): Promise<HomeAnswers> {
	// shortcut: `loadData` keeps what it read, so in development a change shows after a restart
	const data = await loadData(site.href, lang, async (url) => {
		const file = FILES[pathOf(new URL(url).pathname)];
		if (!file) throw new Error(`home: ${url} is not a public file`);
		// The files only look at the address of the site
		return file({ site, params: { lang } } as unknown as APIContext);
	});
	return {
		component: ask(data, "search", "query", query),
		standard: ask(data, "get_standard", "id", "CMP-001"),
		version: ask(data, "list_changes", "from", previousWithNews(data.changes.versions)),
	};
}
