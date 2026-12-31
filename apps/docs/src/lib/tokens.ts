// Groups the tokens of @jotis-me/tokens for the standards pages. Everything comes from the package: a new token appears
// in its group without touching the site.

import { contrast, MIN, ratio } from "./contrast";
import { fold } from "./fold";
import type { Lang } from "./i18n";
import { textsOf } from "./i18n/texts";
import { usageIn } from "./token-usage";

export interface ThemedToken {
	light: string;
	dark: string;
	usage: string;
}
export interface PlainToken {
	value: string;
	usage: string;
}

export interface ColorRow {
	name: string;
	utility: string;
	light: string;
	dark: string;
	usage: string;
}
/** Tailwind utility that a color token exposes. */
export function utilityFor(name: string): string {
	if (name.startsWith("bg-") || name.startsWith("text-") || name.startsWith("border-")) return name;
	if (name.startsWith("fg-")) return `text-${name}`;
	if (name.startsWith("focus-ring")) return `ring-${name}`;
	if (name.startsWith("alpha-")) return `bg-${name.replace(/-(\d+)$/, "/$1")}`;
	return `bg-${name}`;
}

export interface PlainRow {
	name: string;
	value: string;
	usage: string;
	utility?: string;
}

/** Spacing with its numeric Tailwind class (px ÷ 4). */
export function spacingRows(spacing: Record<string, PlainToken>): PlainRow[] {
	return Object.entries(spacing).map(([name, t]) => {
		const px = Number.parseFloat(t.value);
		return {
			name,
			value: t.value,
			usage: t.usage,
			utility: name.startsWith("spacing-") ? `p-${px / 4}` : undefined,
		};
	});
}

export function radiusRows(radius: Record<string, PlainToken>): PlainRow[] {
	return Object.entries(radius).map(([name, t]) => ({
		name,
		value: t.value,
		usage: t.usage,
		utility: `rounded-${name.replace(/^radius-/, "")}`,
	}));
}

export function shadowRows(shadows: Record<string, ThemedToken>): ColorRow[] {
	return Object.entries(shadows).map(([name, t]) => ({
		name,
		utility: name.endsWith("-shadow") ? `shadow-${name.replace(/-shadow$/, "")}` : name,
		light: t.light,
		dark: t.dark,
		usage: t.usage,
	}));
}

/** Families of the Color explorer (design D6 of redesign-docs-site-v2), in their order. */
export const COLOR_FAMILIES = ["text", "bg", "border", "fg", "utility", "alpha", "comp"] as const;
export type ColorFamily = (typeof COLOR_FAMILIES)[number];

/** The family of a token: by its prefix, and the rest (focus, avatars, controls…) in Componentes. */
export function colorFamily(name: string): ColorFamily {
	const prefix = name.split("-")[0];
	return (["text", "bg", "border", "fg", "utility", "alpha"] as const).find((f) => f === prefix) ?? "comp";
}

/** Contrast of a token in a theme: «17,7:1» and whether it is below the WCAG AA minimum. */
export interface TokenRatio {
	label: string;
	low: boolean;
}
export interface ExplorerToken extends ColorRow {
	/** What the filter finds it by: name, utility, the two values and the usage, without accents and in lowercase. */
	search: string;
	/** Contrast against the background of each theme. Only text and icons: a fill or a border is not measured. */
	ratios?: { light?: TokenRatio; dark?: TokenRatio };
}
export interface ExplorerFamily {
	id: ColorFamily;
	label: string;
	tokens: ExplorerToken[];
}

/**
 * The colors of the explorer, by family and in the order of the package. The contrast of text and icons is measured
 * against bg-primary of each theme, except the `_on-brand` ones, which go on the brand sections (their usage note says
 * so: «sobre bg-brand-section»): measuring them against white would give a misleading «1:1 - bajo».
 */
export function explorerFamilies(colors: Record<string, ThemedToken>, lang: Lang = "es"): ExplorerFamily[] {
	const groundOf = (name: string) => colors[name.includes("_on-brand") ? "bg-brand-section" : "bg-primary"];
	const tokens = Object.entries(colors).map(([name, t]) => {
		const family = colorFamily(name);
		const kind = family === "text" ? "text" : family === "fg" ? "icon" : undefined;
		const rate = (theme: "light" | "dark"): TokenRatio | undefined => {
			const ground = groundOf(name);
			if (!kind || !ground) return undefined;
			const r = contrast(t[theme], ground[theme]);
			return r === undefined ? undefined : { label: ratio(r, lang), low: r < MIN[kind] };
		};
		const utility = utilityFor(name);
		const usage = usageIn(lang, t.usage);
		const token: ExplorerToken = {
			name,
			utility,
			light: t.light,
			dark: t.dark,
			usage,
			search: fold(`${name} ${utility} ${t.light} ${t.dark} ${usage}`),
			ratios: kind ? { light: rate("light"), dark: rate("dark") } : undefined,
		};
		return { family, token };
	});
	return COLOR_FAMILIES.map((id) => ({
		id,
		label: textsOf(lang).tokens.families[id],
		tokens: tokens.filter((t) => t.family === id).map((t) => t.token),
	}));
}

/**
 * The sections that the token tables add at the end of the page of a standards area, with their anchor, for the index
 * «En esta página»: their `<h2>` do not come from the Markdown and Astro does not count them among the headings of the
 * page.
 */
export function tokenSections(
	page: string,
	typeGroups: readonly { name: string }[],
	lang: Lang = "es",
): { slug: string; text: string; category: string }[] {
	const t = textsOf(lang).tokens.sections;
	// Each title with the category of `/tokens.json` its table shows
	const sections: Record<string, [text: string, category: string][]> = {
		typography: typeGroups.map((g) => [g.name, "type"]),
		layout: [
			[t.spacing, "spacing"],
			[t.radius, "radius"],
			[t.width, "width"],
		],
		states: [
			[t.shadow, "shadow"],
			[t.blur, "blur"],
		],
	};
	return (sections[page] ?? []).map(([text, category]) => ({
		text,
		category,
		slug: `tokens-${text
			.normalize("NFD")
			.replace(/\p{Diacritic}/gu, "")
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, "-")}`,
	}));
}
