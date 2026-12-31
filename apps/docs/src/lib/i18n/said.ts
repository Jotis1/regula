import type { Lang } from "./index";

/**
 * What a text that lives next to its data says in a language, from a dictionary of Spanish to English. If the Spanish
 * changes, its English stops being found and the build says which one it is.
 */
export const said =
	(english: Record<string, string>, where: string) =>
	(lang: Lang, text: string): string => {
		if (lang === "es" || !text) return text;
		const own = english[text];
		if (!own) throw new Error(`${where} has no English for: ${text}`);
		return own;
	};
