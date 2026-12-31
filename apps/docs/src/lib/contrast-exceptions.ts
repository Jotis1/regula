// Where Regula is below WCAG AA («Contraste», in the colour reference), with the ratio of each theme computed from
// @jotis-me/tokens instead of copied. `contrast-exceptions.test.ts` looks at every natural pair and fails if one is missing
// here. The web paints them with `ContrastExceptions` (DocTables); the MCP and the artifact write them as Markdown.
import { colors } from "@jotis-me/tokens";
import { contrast, ratio } from "./contrast";
import { fill, type Lang } from "./i18n";
import type { TokensTexts } from "./i18n/es/tokens";

type Name = keyof typeof colors;

export interface ContrastException {
	name: Name;
	/** What it is measured against: the background under it or, with `white`, the white text that a fill carries. */
	on: Name | "white";
	how: string;
}

const SERIES =
	"Es una serie de gráfica: la leyenda y los valores dicen lo que el color no alcanza (COL-007).";
const DECORATION = "Solo adorna: lo que dice está también en el texto de al lado.";
const TINT = "Es el icono de un `FeaturedIcon` tintado: el título de al lado dice lo mismo.";

export const CONTRAST_EXCEPTIONS: readonly ContrastException[] = [
	{
		name: "text-warning-primary",
		on: "bg-primary",
		how: "Una palabra corta con su icono. La explicación, en `text-secondary`.",
	},
	{
		name: "text-success-primary",
		on: "bg-primary",
		how: "Una palabra corta con su icono. La explicación, en `text-secondary`.",
	},
	{
		name: "text-warning-primary",
		on: "bg-warning-primary",
		how: "Igual sobre su tinte: palabra corta con icono.",
	},
	{
		name: "text-success-primary",
		on: "bg-success-primary",
		how: "Igual sobre su tinte: palabra corta con icono.",
	},
	{
		name: "text-error-primary",
		on: "bg-error-primary",
		how: "Le faltan décimas. Palabra corta con icono; un mensaje largo va sobre `bg-primary`.",
	},
	{ name: "text-error-primary", on: "bg-tertiary", how: "El error se escribe sobre `bg-primary`." },
	{
		name: "text-quaternary",
		on: "bg-tertiary",
		how: "Sobre `bg-tertiary`, el texto va en `text-tertiary` o más oscuro.",
	},
	{
		name: "text-placeholder",
		on: "bg-tertiary",
		how: "Un campo lleva `bg-primary`, donde sí llega.",
	},
	{
		name: "text-quaternary_on-brand",
		on: "bg-brand-section_subtle",
		how: "Solo para lo que se puede perder, como el aviso legal del pie.",
	},
	{
		name: "text-editor-icon-fg",
		on: "bg-primary",
		how: "Son los botones de `TextEditor` en reposo. Cada uno lleva su nombre.",
	},
	{ name: "fg-quaternary", on: "bg-primary", how: DECORATION },
	{ name: "fg-warning-primary", on: "bg-primary", how: "El icono de un aviso, con su palabra al lado." },
	{
		name: "fg-warning-secondary",
		on: "bg-primary",
		how: "Estrellas y puntos de estado, con su cifra o su palabra.",
	},
	{
		name: "fg-success-secondary",
		on: "bg-primary",
		how: "Puntos y flechas de estado, con su cifra o su palabra.",
	},
	{ name: "fg-brand-secondary_alt", on: "bg-primary", how: DECORATION },
	{ name: "featured-icon-light-fg-warning", on: "bg-warning-secondary", how: TINT },
	{ name: "featured-icon-light-fg-success", on: "bg-success-secondary", how: TINT },
	{ name: "bg-success-solid", on: "white", how: "Lleva un icono blanco, no texto normal." },
	{ name: "bg-warning-solid", on: "white", how: "Lleva un icono blanco, no texto normal." },
	{
		name: "bg-error-solid_hover",
		on: "white",
		how: "Solo mientras el ratón está encima de un botón destructivo, en oscuro.",
	},
	{
		name: "border-primary",
		on: "bg-primary",
		how: "Queda por debajo del 3:1 para bordes de control, así que **todo input lleva etiqueta visible**.",
	},
	{
		name: "border-error_subtle",
		on: "bg-primary",
		how: "El borde de un campo con error en reposo: el mensaje de error va debajo.",
	},
	{
		name: "toggle-border",
		on: "bg-primary",
		how: "El filo de un `Toggle` apagado, que lleva su etiqueta al lado.",
	},
	{ name: "utility-sky-500", on: "bg-primary", how: SERIES },
	{ name: "utility-orange-500", on: "bg-primary", how: SERIES },
	{ name: "utility-purple-400", on: "bg-primary", how: SERIES },
];

/** What an exception is measured against, in words, or `undefined` over the usual `bg-primary`. */
export function exceptionOver({ on }: ContrastException, t: TokensTexts["exceptions"]): string | undefined {
	if (on === "white") return t.white;
	return on === "bg-primary" ? undefined : fill(t.over, { on });
}

/** The ratio of an exception in one theme, like `2,9:1` (or `-` if a value is not a colour that can be measured). */
export function exceptionRatio(e: ContrastException, theme: "light" | "dark", lang: Lang): string {
	const r = contrast(colors[e.name][theme], e.on === "white" ? "#ffffff" : colors[e.on][theme]);
	return r === undefined ? "-" : ratio(r, lang);
}
