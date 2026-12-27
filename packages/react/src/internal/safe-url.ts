const LINKS = ["http", "https", "mailto", "tel"];
const IMAGES = ["http", "https"];

const parses = (url: string) => {
	try {
		return !!new URL(url).host;
	} catch {
		return false;
	}
};

/**
 * The address that a person writes or pastes, ready for `href` (or `src`, with `image`), or `null` if it must not be
 * used. It lets through what it knows, so a `javascript:` or whatever comes next stays out.
 */
export function safeUrl(raw: string, image = false): string | null {
	// The browser ignores the control characters, so `java\nscript:` runs
	// biome-ignore lint/suspicious/noControlCharactersInRegex: they are what has to go
	const url = raw.replace(/[\u0000-\u001f\u007f]/g, "").trim();
	if (url.startsWith("/") || (!image && url.startsWith("#"))) return url;
	if (!image && /^[^\s@/:?#]+@[^\s@/:?#]+\.[^\s@/:?#]+$/.test(url)) return `mailto:${url}`;
	// `jotis.me`, `jotis.me/a` or `localhost:3000`
	if (/^(?:[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+(?=[/?#:]|$)|localhost(?=[/:]|$))(?!:\D)/iu.test(url))
		return parses(`https://${url}`) ? `https://${url}` : null;
	const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(url)?.[1]?.toLowerCase();
	if (!scheme || !(image ? IMAGES : LINKS).includes(scheme)) return null;
	return scheme.startsWith("http") && !parses(url) ? null : url;
}
