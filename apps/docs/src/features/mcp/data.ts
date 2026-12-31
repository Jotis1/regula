// What the MCP answers with: the six public JSON files of the same deployment (spec mcp-server, «Datos públicos en
// JSON»). The server has no other source, so a tool returns byte for byte what the site publishes.
import type { changesJson } from "../../lib/changes-json";
import type { componentsJson } from "../../lib/components-json";
import type { guidesJson } from "../../lib/guides-json";
import type { iconsJson } from "../../lib/icons-json";
import type { standardsJson } from "../../lib/standards";
import type { tokensJson } from "../../lib/tokens-json";

export type StandardsData = ReturnType<typeof standardsJson>;
export type ComponentsData = ReturnType<typeof componentsJson>;
export type TokensData = ReturnType<typeof tokensJson>;
export type IconsData = ReturnType<typeof iconsJson>;
export type ChangesData = ReturnType<typeof changesJson>;
export type GuidesData = ReturnType<typeof guidesJson>;

export interface RegulaData {
	standards: StandardsData;
	components: ComponentsData;
	tokens: TokensData;
	icons: IconsData;
	changes: ChangesData;
	guides: GuidesData;
}

import type { Lang } from "../../lib/i18n";

const SITE = "https://regula.jotis.me";

/**
 * Where to read the data from. The `Host` of a request is written by whoever sends it, so it only picks among our own:
 * the Vercel deployment that answers, or this computer in development. Anything else reads production.
 */
export function dataOrigin(url: URL, env: Record<string, string | undefined>): string {
	if (url.host === env.VERCEL_URL || url.host === env.VERCEL_BRANCH_URL) return `https://${url.host}`;
	if (!env.VERCEL && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) return url.origin;
	return SITE;
}

export type Fetcher = (url: string) => Promise<Response>;

const cache = new Map<string, Promise<RegulaData>>();

async function json<T>(origin: string, path: string, get: Fetcher): Promise<T> {
	const response = await get(new URL(path, origin).href);
	if (!response.ok) throw new Error(`${path} answered ${response.status}`);
	return (await response.json()) as T;
}

/**
 * Downloads the six JSON files of a language from the origin that serves `/mcp`. They are kept in memory while the instance lives;
 * a failure is not kept, so the next request tries again.
 */
export function loadData(
	origin: string,
	lang: Lang = "es",
	get: Fetcher = (url) => fetch(url),
): Promise<RegulaData> {
	const key = `${lang} ${origin}`;
	const root = lang === "en" ? "/en" : "";
	const cached = cache.get(key);
	if (cached) return cached;
	const loading = Promise.all([
		json<StandardsData>(origin, `${root}/standards.json`, get),
		json<ComponentsData>(origin, `${root}/components.json`, get),
		json<TokensData>(origin, `${root}/tokens.json`, get),
		json<IconsData>(origin, `${root}/icons.json`, get),
		json<ChangesData>(origin, `${root}/changes.json`, get),
		json<GuidesData>(origin, `${root}/guides.json`, get),
	]).then(([standards, components, tokens, icons, changes, guides]) => ({
		standards,
		components,
		tokens,
		icons,
		changes,
		guides,
	}));
	cache.set(key, loading);
	loading.catch(() => cache.delete(key));
	return loading;
}
