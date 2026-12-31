// WCAG 2.x contrast between two sRGB colors, calculated in the build for the table of Color (design §6).
import type { Lang } from "./i18n";

/** Relative luminance of a #rrggbb (or #rgb) color. The 8-digit ones (with alpha) do not have a single answer. */
export function luminance(hex: string): number | undefined {
	let h = hex.replace("#", "");
	if (h.length === 3) h = [...h].map((c) => c + c).join("");
	if (h.length !== 6) return undefined;
	const [r, g, b] = [0, 2, 4].map((i) => {
		const c = Number.parseInt(h.slice(i, i + 2), 16) / 255;
		return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	}) as [number, number, number];
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast ratio between two colors, with one decimal (17.9 and not 17.93). */
export function contrast(a: string, b: string): number | undefined {
	const la = luminance(a);
	const lb = luminance(b);
	if (la === undefined || lb === undefined) return undefined;
	const [hi, lo] = la > lb ? [la, lb] : [lb, la];
	return Math.round(((hi + 0.05) / (lo + 0.05)) * 10) / 10;
}

const DECIMAL = { es: new Intl.NumberFormat("es-ES"), en: new Intl.NumberFormat("en-GB") };
/** `17.9` → `17,9:1` in Spanish and `17.9:1` in English. */
export const ratio = (n: number, lang: Lang = "es") => `${DECIMAL[lang].format(n)}:1`;

/** WCAG AA minimums: 4.5:1 for text and 3:1 for icons and graphic elements. */
export const MIN = { text: 4.5, icon: 3 } as const;
