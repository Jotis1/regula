// The block an app pastes in its style sheet to change Regula: every base value, with the one it has today. Written from
// the tokens, and a test compares it with the style sheets of the package.

import { blur, radius, shadows, type, width } from "@jotis-me/tokens";
import type { Lang } from "./i18n";

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const COMMENTS = {
	es: {
		brand: "Tu marca. El 600 es el de los botones",
		gray: "El gris de los textos, los bordes y los fondos",
		font: "Las letras",
		text: "Los tamaños de letra, con su interlineado",
		radius: "Las esquinas",
		shadow: "Las sombras",
		blur: "Los desenfoques",
		space: "El espacio: todos los rellenos y las separaciones salen de aquí",
		width: "El ancho de la página y el de un párrafo",
	},
	en: {
		brand: "Your brand. 600 is the one of the buttons",
		gray: "The gray of the texts, the borders and the backgrounds",
		font: "The typefaces",
		text: "The text sizes, with their line height",
		radius: "The corners",
		shadow: "The shadows",
		blur: "The blurs",
		space: "The space: every padding and every gap comes from here",
		width: "The width of the page and of a paragraph",
	},
} satisfies Record<Lang, Record<string, string>>;

/** Tailwind's name of the two families Regula's scales are. */
const scale = (name: string, family: string) =>
	STEPS.map((step) => `--${name}-${step}: var(--color-${family}-${step});`);

const rem = (px: string) => `${Number.parseFloat(px) / 16}rem`;

/** Each size once: the tokens repeat it for every weight. */
const sizes = () => [
	...new Set(
		type.groups.flatMap((group) =>
			group.styles.flatMap((s) => {
				const name = `--text-${s.name.replace(/-(regular|medium|semibold|bold)$/, "").replace(/^text-/, "")}`;
				return [
					`${name}: ${rem(s.fontSize)};`,
					`${name}--line-height: ${rem(s.lineHeight)};`,
					...(s.letterSpacing && s.letterSpacing !== "0"
						? [`${name}--letter-spacing: ${s.letterSpacing};`]
						: []),
				];
			}),
		),
	),
];

const named = (tokens: Record<string, { value: string } | { light: string }>, names: string[]) =>
	names.map((name) => {
		const token = tokens[name];
		if (!token) throw new Error(`the theme block names ${name}, which is not a token`);
		return `--${name}: ${"value" in token ? token.value : token.light};`;
	});

/** The colors of the block, on their own: what the brand guide shows. */
export function colorBlock(lang: Lang = "es"): string {
	const say = COMMENTS[lang];
	return block([
		[say.brand, scale("brand", "indigo")],
		[say.gray, scale("gray", "zinc")],
	]);
}

export function themeBlock(lang: Lang = "es"): string {
	const say = COMMENTS[lang];
	return block([
		[say.brand, scale("brand", "indigo")],
		[say.gray, scale("gray", "zinc")],
		[say.font, Object.entries(type.families).map(([name, value]) => `--font-${name}: ${value};`)],
		[say.text, sizes()],
		[say.radius, named(radius, Object.keys(radius))],
		// The focus ring is made of the brand, so it is not here
		[
			say.shadow,
			named(
				shadows,
				Object.keys(shadows).filter((name) => !name.endsWith("-shadow")),
			),
		],
		[
			say.blur,
			Object.entries(blur).map(
				([name, { value }]) =>
					`--${name.replace("backdrop-", "")}: ${value.replace(/^blur\((.*)\)$/, "$1")};`,
			),
		],
		[say.space, ["--spacing: 0.25rem;"]],
		[say.width, named(width, ["container-max-width-desktop", "paragraph-max-width"])],
	]);
}

function block(groups: [comment: string, lines: string[]][]): string {
	const body = groups.map(([comment, lines]) =>
		[`/* ${comment} */`, ...lines].map((l) => `\t${l}`).join("\n"),
	);
	return `:root {\n${body.join("\n\n")}\n}`;
}
