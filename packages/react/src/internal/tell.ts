// How a text of the catalogue travels from a component that the server paints to the client piece that reads
// `RegulaMessages`: its key and its data, and not the function that writes it, which cannot cross.
import type { Messages } from "../messages/es.js";
import { formatNumber, streamMoney } from "./format.js";

/** A figure inside a text: the piece that paints it writes it, in the language of the catalogue. */
export interface Figure {
	figure: number;
	/** With it, the figure is money. */
	currency?: string;
	/** What goes after it. */
	unit?: string;
	/** It wins over the one of the catalogue. */
	locale?: string;
}

/** A text of the catalogue (`of`) or some texts in a row (`parts`), with what it says in Spanish. */
export interface Phrase {
	of?: string;
	args?: unknown[];
	parts?: (Words | Figure)[];
	sep?: string;
	es: string;
}

/** A text of the app, as it is, or one of the catalogue. */
export type Words = string | Phrase;

const isObject = (value: unknown): value is object => typeof value === "object" && value !== null;
export const isPhrase = (value: unknown): value is Phrase =>
	isObject(value) && "es" in value && ("of" in value || "parts" in value);
const isFigure = (value: unknown): value is Figure => isObject(value) && "figure" in value;

/** The text of a phrase or a figure with a catalogue or, without one, in Spanish. Anything else, as it is. */
export function tell<T>(value: T, messages?: Messages): Exclude<T, Phrase | Figure> | string {
	if (isFigure(value)) {
		const locale = value.locale ?? messages?.locale;
		const { figure, currency, unit } = value;
		const written =
			currency === undefined
				? formatNumber(figure, undefined, locale)
				: streamMoney(figure, currency, locale);
		return unit ? `${written} ${unit}` : written;
	}
	if (!isPhrase(value)) return value as Exclude<T, Phrase | Figure>;
	if (!messages) return value.es;
	if (value.parts) return value.parts.map((part) => tell(part, messages)).join(value.sep);
	const text = value.of
		?.split(".")
		.reduce<unknown>((group, key) => (group as Record<string, unknown>)[key], messages);
	return typeof text === "function"
		? text(...(value.args ?? []).map((arg) => tell(arg, messages)))
		: (text as string);
}

/** Some texts in a row. With only texts of the app there is nothing to look up: a text. */
export function inARow(sep: string, ...parts: (Words | Figure)[]): Words {
	const es = parts.map((part) => tell(part)).join(sep);
	return parts.every((part) => typeof part === "string") ? es : { sep, parts, es };
}
