import type { ReactNode } from "react";

// The package does not depend on the Node types: the app's bundler replaces `process.env.NODE_ENV`
declare const process: { env: { NODE_ENV?: string } } | undefined;

/** A line, or a colour of the bars: its name and a value for each label. */
export interface ChartSeries {
	/** Name in the legend, in the bubble and in the table for screen readers. */
	name?: string;
	/** One value per label. `null`, or a value that is not a number, is a gap: "Sin datos". */
	data: (number | null)[];
	/** Its own colour (any CSS colour). By default, the one of its position in the palette of series. */
	color?: string;
}

/** Series palette of the guide, in order (COL-007). Neighbors can be told apart with color blindness too. */
export const SERIES = [
	"var(--utility-brand-600)",
	"var(--utility-pink-500)",
	"var(--utility-sky-500)",
	"var(--utility-orange-500)",
	"var(--utility-purple-400)",
] as const;

/** The colour that the app gave, unless it brings more than a colour (another style, an image). */
export const ownColor = (color?: string): string | undefined =>
	color && /[;{}]|url\(/i.test(color) ? undefined : color;

/** The one of the series or, if it is missing or not valid, the one of its position. */
export const seriesColor = (i: number, color?: string): string =>
	ownColor(color) ?? SERIES[i % SERIES.length] ?? SERIES[0];

/** The value at a position, or `null` when it is missing or is not a number. */
export const valueAt = (data: (number | null)[], i: number): number | null => {
	const v = data[i];
	return typeof v === "number" && Number.isFinite(v) ? v : null;
};

/** A value that is missing or is not a number counts as zero. */
export const numberAt = (data: (number | null)[], i: number): number => valueAt(data, i) ?? 0;

/** What fades when something is selected or highlighted: the same time as the data (STA-003). */
export const FADE =
	"transition-opacity duration-260 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none";

/** Warns while developing, once per component, that the chart gets more than it can show. */
const warned = new Set<string>();
export function warnExtra(component: string, extra: boolean, message: string) {
	if (!extra || warned.has(component)) return;
	if (typeof process === "undefined" || process.env.NODE_ENV === "production") return;
	warned.add(component);
	console.warn(`[regula] ${component}: ${message}`);
}

/** Series that would repeat a colour of the palette. */
export const warnSeries = (component: string, series: ChartSeries[]) =>
	warnExtra(
		component,
		series.slice(SERIES.length).some((s) => !ownColor(s.color)),
		"more than five series repeat colours. Join the smallest ones or give them a `color`.",
	);

/** How many decimals a number has. */
export const decimals = (v: number): number => String(v).split(".")[1]?.length ?? 0;

/** The part that a key leads to in a round chart of `n` parts, wrapping around; `undefined` if it is not a key for moving. */
export const partForKey = (key: string, current: number, n: number): number | undefined =>
	({
		ArrowRight: (current + 1) % n,
		ArrowDown: (current + 1) % n,
		ArrowLeft: (current - 1 + n) % n,
		ArrowUp: (current - 1 + n) % n,
		Home: 0,
		End: n - 1,
	})[key];

/**
 * How numbers are written: a function, or `Intl.NumberFormat` options. The object is the one that works from a server
 * page of Next.js or in an Astro island, because a function cannot travel to the browser.
 */
export type ChartFormat = ((v: number) => string) | Intl.NumberFormatOptions;

export function chartFormatter(format: ChartFormat | undefined, locale: string): (v: number) => string {
	if (typeof format === "function") return format;
	if (format === null && typeof process !== "undefined" && process.env.NODE_ENV !== "production")
		console.warn(
			'Regula: a una gráfica le ha llegado `format` vacío. Una función no puede pasar a una isla de Astro: usa opciones de Intl.NumberFormat, como { style: "currency", currency: "EUR" }.',
		);
	// No decimals in integers («1.000 €»), and with a separator in four-digit numbers too
	const f = new Intl.NumberFormat(locale, {
		useGrouping: "always",
		trailingZeroDisplay: "stripIfInteger",
		...format,
	} as Intl.NumberFormatOptions);
	return (v) => f.format(v);
}

/** Percentage without decimals, or with one if it is under 1%. */
export const chartPercent = (ratio: number, locale: string): string =>
	new Intl.NumberFormat(locale, {
		style: "percent",
		maximumFractionDigits: ratio !== 0 && Math.abs(ratio) < 0.01 ? 1 : 0,
	}).format(ratio);

/** Round marks of the scale, from lowest to highest: they include zero and go below it if there are negatives. */
export function ticks(min: number, max: number): number[] {
	const lo = Math.min(0, min);
	// All at zero: a scale up to 1
	const hi = Math.max(0, max) || (lo ? 0 : 1);
	const range = hi - lo;
	const e = 10 ** Math.floor(Math.log10(range / 4));
	const step = ([1, 2, 2.5, 5].find((s) => s * e >= (range / 4) * 0.999) ?? 10) * e;
	// So close to zero that it does not give a scale: the one of a chart without data
	if (!(step > 0 && Number.isFinite(step))) return ticks(0, 0);
	const first = Math.floor(lo / step + 1e-9);
	const last = Math.max(first + 1, Math.ceil(hi / step - 1e-9));
	return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

/**
 * Titles of the axes (`axisLabels`): the one of the vertical axis goes rotated on the left, and the one of the
 * horizontal axis under the labels.
 */
export interface AxisTitles {
	/** The one of the horizontal axis. */
	x?: string;
	/** The one of the vertical axis. */
	y?: string;
}

/** `legend`: `true` and `"top"` put it above; `"right"`, in a column on the right; `false`, none. */
export type ChartLegendPosition = boolean | "top" | "right";

export const legendSide = (
	legend: ChartLegendPosition | undefined,
	series: number,
): "top" | "right" | null =>
	legend === "right"
		? "right"
		: legend === "top" || legend === true || (legend === undefined && series > 1)
			? "top"
			: null;

/** Approximate width of a 12 px text. */
export const textWidth = (text: string) => text.length * 7;

const cut = (text: string, chars: number) =>
	text.length > chars ? `${text.slice(0, Math.max(1, chars - 1)).trimEnd()}…` : text;

/**
 * Splits a text by its words in lines of `chars` letters; a longer word goes on in the next line. What does not fit in
 * `max` lines is cut.
 */
export function wrapText(text: string, chars: number, max = Number.POSITIVE_INFINITY): string[] {
	const lines: string[] = [];
	const part = new RegExp(`\\S{${Math.max(1, chars - 1)}}(?=\\S{2})`, "g");
	for (const word of (max > 1 ? text.replace(part, "$&- ") : text).split(/\s+/)) {
		const last = lines[lines.length - 1];
		if (last !== undefined && (lines.length === max || last.length + 1 + word.length <= chars))
			lines[lines.length - 1] = `${last} ${word}`;
		else lines.push(word);
	}
	return lines.map((l) => cut(l, chars));
}

/**
 * The data of a chart in a table only for screen readers: the chart is an image with a name and here go its values, row
 * by row.
 */
export function ChartTable({
	caption,
	columns,
	rows,
}: {
	caption: string;
	/** Headers: the first one is the one of the rows. */
	columns: string[];
	/** Each row: its header and its values already formatted. */
	rows: { label: string; values: (string | number)[] }[];
}): ReactNode {
	return (
		// The box clips: a table ignores the width of `sr-only` and would widen the page
		<div className="sr-only">
			<table>
				<caption>{caption}</caption>
				<thead>
					<tr>
						{columns.map((c, i) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: headers can be repeated; the order is fixed
							<th key={i} scope="col">
								{c}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((r, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: rows can repeat a name; the order is fixed
						<tr key={i}>
							<th scope="row">{r.label}</th>
							{r.values.map((v, j) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: one cell per column, in order
								<td key={j}>{v}</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
