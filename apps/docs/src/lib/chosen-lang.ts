// The language somebody chose on purpose. `vercel.json` reads the same cookie on the way in through the home.
import type { Lang } from "./i18n";

export const LANG_COOKIE = "regula-lang";

export const hasChosen = (): boolean =>
	document.cookie.split("; ").some((cookie) => cookie.startsWith(`${LANG_COOKIE}=`));

export function rememberLang(lang: Lang): void {
	const secure = location.protocol === "https:" ? "; secure" : "";
	// biome-ignore lint/suspicious/noDocumentCookie: Firefox and Safari got the Cookie Store API too recently
	document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax${secure}`;
}

/** Whoever reads one of these prefers the Spanish page. The same list is in `vercel.json`. */
const READS_SPANISH = /^(es|ca|gl|eu)(-|$)/i;
export const preferredLang = (language: string): Lang => (READS_SPANISH.test(language) ? "es" : "en");
