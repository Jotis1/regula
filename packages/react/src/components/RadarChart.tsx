"use client";

import { type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from "react";
import {
	type ChartFormat,
	type ChartSeries,
	ChartTable,
	chartFormatter,
	partForKey,
	seriesColor,
	ticks,
	valueAt,
	warnSeries,
	wrapText,
} from "../internal/chart.js";
import { ChartTip, NoData, useLinger, useTapOutside } from "../internal/chart-tip.js";
import { cx } from "../internal/cx.js";
import { useHiddenSeries } from "../internal/use-hidden-series.js";
import { useTween } from "../internal/use-tween.js";
import { useWidth } from "../internal/use-width.js";
import { ChartLegend } from "./ChartLegend.js";
import { useMessages } from "./RegulaMessages.js";

export interface RadarChartProps {
	/** The axes, clockwise from the top: "Mon", "Tue"… */
	axes: string[];
	/** Up to five series, with one value per axis. Without `color`, the series palette in order. */
	series: ChartSeries[];
	/** Value of the outer edge. By default, a round ceiling for the highest value. */
	max?: number;
	/** Polygons of the grid. By default, the ones that give round numbers, or 5 with `max`. */
	levels?: number;
	/**
	 * Legend: `"bottom"` below, `"right"` in a column on the right, `false` none. By default, below with two series or
	 * more. On the right it goes below when the drawing would have less than 320 px.
	 */
	legend?: false | "bottom" | "right";
	/** What is shown without data, instead of "Sin datos". */
	empty?: ReactNode;
	/** How the values are written: options of `Intl.NumberFormat` (from the server or in an island) or a function. */
	format?: ChartFormat;
	/**
	 * With `false` it is only a drawing: it cannot be explored and nothing takes the focus. For mockups and paper.
	 * @default true
	 */
	interactive?: boolean;
	/** What the chart tells, for screen readers. @default "Gráfica de radar" */
	"aria-label"?: string;
	/** Headers of the table of values for screen readers, to replace them. */
	labels?: { axis?: string; series?: (n: number) => string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// The canvas of the Figma (`_Radar chart`): 392 × 372, centre 7 px below the middle and a radius of 152. In a narrower
// place it keeps its proportion
const W = 392;
const H = 372;
const R = 152;
const TURN = 2 * Math.PI;
/** Between the drawing and the names, and the height of a line of them. */
const AWAY = 18;
const LINE = 16;
/** A letter of a name, in px, and the smallest drawing that is still read. */
const LETTER = 7.3;
const SMALLEST = 44;

interface AxisName {
	/** The name, in lines. */
	lines: string[];
	/** Where the name goes across, by its `anchor`. */
	x: number;
	/** The first line; the others go below. */
	y: number;
	/** The side of the text that stays at `x`. */
	anchor: "start" | "middle" | "end";
}

/** Where each name goes with a radius. A name of several lines grows away from the drawing. */
function nameAt(lines: string[], angle: number, radius: number, cx0: number, cy: number): AxisName {
	const cos = Math.sin(angle);
	const sin = -Math.cos(angle);
	return {
		lines,
		x: cx0 + (radius + AWAY) * cos,
		y: cy + (radius + AWAY) * sin + 4 + sin * 6 - ((lines.length - 1) * LINE * (1 - sin)) / 2,
		anchor: Math.abs(cos) < 0.15 ? "middle" : cos > 0 ? "start" : "end",
	};
}

/** The names in lines, and the largest drawing that lets all of them fit. */
function layout(axes: string[], width: number, height: number) {
	const cx0 = width / 2;
	const cy = height / 2 + 7;
	const letters = (px: number) => Math.max(3, Math.floor(px / LETTER));
	const longest = letters(cx0 - AWAY - SMALLEST);
	const lines = axes.map((axis) => {
		// Short lines leave more room for the drawing, but a word is only divided when there is no other way
		const word = Math.max(...axis.split(/\s+/).map((w) => w.length));
		return wrapText(axis, Math.min(longest, Math.max(11, word)));
	});
	const place = (radius: number) =>
		lines.map((l, i) => nameAt(l, (TURN * i) / axes.length, radius, cx0, cy));
	const fits = (names: AxisName[]) =>
		names.every(({ lines, x, y, anchor }) => {
			const w = Math.max(...lines.map((l) => l.length)) * LETTER + 4;
			const from = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
			return from >= 0 && from + w <= width && y >= 11 && y + (lines.length - 1) * LINE <= height + 2;
		});
	let radius = R;
	while (radius > SMALLEST && !fits(place(radius))) radius--;
	return { cx0, cy, radius, names: place(radius) };
}

/**
 * Radar chart (Figma `Radar chart`, `1084:7362`): one series per polygon over axes that come out of the centre. You
 * move through the axes to compare the series, and it has their values in a table for screen readers.
 */
export function RadarChart({
	axes,
	series,
	max,
	levels,
	legend,
	empty,
	format,
	interactive = true,
	labels,
	className,
	...rest
}: RadarChartProps) {
	const m = useMessages();
	const n = axes.length;
	const name = rest["aria-label"] ?? m.chart.radar;
	const fmt = chartFormatter(format, m.locale);
	const plotRef = useRef<HTMLDivElement>(null);
	const { width, ready } = useWidth(plotRef, W);
	const height = (Math.min(width, W) * H) / W;
	const at = (si: number, i: number) => valueAt(series[si]?.data ?? [], i);
	const isEmpty = !axes.some((_, i) => series.some((_s, si) => at(si, i) !== null));
	const live = interactive && ready && !isEmpty;
	warnSeries("RadarChart", series);
	const [hover, setHover] = useState<number | null>(null);
	const [highlight, setHighlight] = useState<number | null>(null);
	const { hidden, visible, toggle } = useHiddenSeries(series);
	const active = live && hover !== null && hover < n ? hover : null;
	const tip = useLinger(active);
	const colors = series.map((s, i) => seriesColor(i, s.color));
	const names = series.map((s, i) => s.name ?? (labels?.series ?? m.chart.seriesNumber)(i + 1));
	const write = (v: number | null) => (v === null ? m.chart.noData : fmt(v));

	const round = ticks(0, Math.max(0, ...visible.flatMap((si) => axes.map((_, i) => at(si, i) ?? 0))));
	// A `max` of zero, like that of empty data, gives no scale
	const limit = max && max > 0 ? max : undefined;
	const goal = limit ?? round[round.length - 1] ?? 1;
	const count = levels ?? (limit === undefined ? round.length - 1 : 5);
	const levelsUp = Array.from({ length: count }, (_, k) =>
		Number(((goal * (k + 1)) / count).toPrecision(12)),
	);
	const marks = isEmpty ? levelsUp.slice(-1) : levelsUp;
	const tween = useTween({
		top: [goal],
		shown: series.map((_, i) => (hidden.includes(i) ? 0 : 1)),
		data: series.flatMap((_, si) => axes.map((_a, i) => at(si, i) ?? 0)),
	});
	const top = tween.top[0] || 1;

	const { cx0, cy, radius, names: axisNames } = layout(axes, width, height);
	const point = (i: number, r: number) => {
		const a = (TURN * i) / n;
		return [cx0 + r * Math.sin(a), cy - r * Math.cos(a)] as const;
	};
	const reach = (v: number) => (radius * Math.max(0, Math.min(top, v))) / top;
	const polygon = (r: (i: number) => number, has: (i: number) => boolean = () => true) =>
		axes
			.map((_, i) => i)
			.filter(has)
			.map((i) =>
				point(i, r(i))
					.map((v) => v.toFixed(1))
					.join(","),
			)
			.join(" ");
	const fade = (si: number) => (highlight !== null && highlight !== si ? 0.2 : 1);

	useTapOutside(plotRef, live && hover !== null, () => setHover(null));
	const onPointer = (e: PointerEvent) => {
		const box = e.currentTarget.getBoundingClientRect();
		const k = box.width ? width / box.width : 1;
		const x = (e.clientX - box.left) * k - cx0;
		const y = (e.clientY - box.top) * k - cy;
		if (Math.hypot(x, y) > radius + 32) {
			setHover(null);
			return;
		}
		setHover(Math.round((((Math.atan2(x, -y) + TURN) % TURN) / TURN) * n) % n);
	};
	const onKeyDown = (e: KeyboardEvent) => {
		const next = partForKey(e.key, active ?? 0, n);
		if (next !== undefined) setHover(next);
		else if (e.key === "Escape" && hover !== null) setHover(null);
		else return;
		e.preventDefault();
	};

	const drawing = (
		<>
			<svg
				viewBox={`0 0 ${width} ${height}`}
				className="block size-full overflow-visible"
				role={live ? undefined : "img"}
				aria-label={live ? undefined : name}
				aria-hidden={live || undefined}
			>
				{marks.map((v) =>
					v <= top * 1.001 ? (
						<polygon
							key={v}
							data-level=""
							points={polygon(() => reach(v))}
							fill="none"
							stroke="var(--border-secondary)"
						/>
					) : null,
				)}
				{axisNames.map(({ lines, x: lx, y: ly, anchor }, i) => {
					const [x, y] = point(i, radius);
					return (
						// biome-ignore lint/suspicious/noArrayIndexKey: axes can repeat their name; the order is fixed
						<g key={i}>
							{isEmpty ? null : (
								<line
									x1={cx0}
									y1={cy}
									x2={x}
									y2={y}
									stroke={i === active ? "var(--text-tertiary)" : "var(--border-secondary)"}
								/>
							)}
							<text
								x={lx}
								y={ly}
								textAnchor={anchor}
								fontSize={14}
								fontWeight={i === active ? 600 : 500}
								fill={i === active ? "var(--text-primary)" : "var(--text-tertiary)"}
							>
								{lines.length > 1
									? lines.map((l, k) => (
											// biome-ignore lint/suspicious/noArrayIndexKey: the lines of a name, in order
											<tspan key={k} x={lx} dy={k ? LINE : undefined}>
												{l}
											</tspan>
										))
									: lines[0]}
							</text>
						</g>
					);
				})}
				{series.map((_, si) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: the order of the series is fixed
					<g key={si} opacity={tween.shown[si] ?? 1}>
						<polygon
							data-series={si}
							points={polygon(
								(i) => reach(tween.data[si * n + i] ?? 0),
								(i) => at(si, i) !== null,
							)}
							fill={colors[si]}
							fillOpacity={highlight === si ? 0.22 : 0.08}
							stroke={colors[si]}
							strokeWidth={2}
							strokeLinejoin="round"
							opacity={fade(si)}
							className="transition-[opacity,fill-opacity] duration-260 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
						/>
					</g>
				))}
				{active === null
					? null
					: visible.map((si) => {
							if (at(si, active) === null) return null;
							const [x, y] = point(active, reach(tween.data[si * n + active] ?? 0));
							return (
								<circle
									key={si}
									cx={x}
									cy={y}
									r={5}
									fill={colors[si]}
									stroke="var(--bg-primary)"
									strokeWidth={2}
								/>
							);
						})}
				{/* The scale, last: no polygon covers it */}
				{marks.map((v) =>
					!isEmpty && v <= top * 1.001 ? (
						<text
							key={v}
							data-scale=""
							x={cx0 + 5}
							y={cy - reach(v) + 4}
							fontSize={12}
							fontWeight={500}
							fill="var(--text-secondary)"
							stroke="var(--bg-primary)"
							strokeWidth={4}
							paintOrder="stroke"
						>
							{fmt(v)}
						</text>
					) : null,
				)}
			</svg>
			{tip.at !== null ? (
				<ChartTip
					key={tip.turn}
					shown={tip.on}
					title={axes[tip.at] ?? ""}
					rows={visible.map((si) => ({
						color: colors[si] ?? "",
						value: write(at(si, tip.at ?? 0)),
						name: series[si]?.name,
					}))}
					x={point(tip.at, radius)[0]}
					y={Math.min(
						Math.max(0, point(tip.at, radius)[1] + 16),
						height - 40 - 22 * visible.length,
					)}
					width={width}
				/>
			) : null}
			{isEmpty ? <NoData>{empty ?? m.chart.noData}</NoData> : null}
		</>
	);

	const side = legend === undefined ? (series.length > 1 ? "bottom" : false) : legend;
	const box = cx(
		"relative aspect-[392/372] min-w-0 max-w-[392px]",
		// With the legend on the right, the drawing asks for 320 px: without them, the legend goes below
		side === "right" ? "flex-[1_1_320px]" : "w-full flex-[1_1_auto]",
	);
	return (
		<figure
			className={cx(
				"m-0 flex gap-4 font-body",
				side === "right" ? "flex-row flex-wrap items-start" : "flex-col items-center",
				className,
			)}
		>
			{live ? (
				<div
					ref={plotRef}
					role="application"
					aria-label={name}
					// biome-ignore lint/a11y/noNoninteractiveTabindex: it is a control: you move through it with the arrow keys
					tabIndex={0}
					className={cx(box, "rounded-md outline-none focus-visible:shadow-focus-ring")}
					onPointerDown={onPointer}
					onPointerMove={onPointer}
					onPointerLeave={(e) => e.pointerType !== "touch" && setHover(null)}
					onFocus={(e) => {
						if (hover === null && e.currentTarget.matches(":focus-visible")) setHover(0);
					}}
					onBlur={() => setHover(null)}
					onKeyDown={onKeyDown}
				>
					{drawing}
				</div>
			) : (
				<div ref={plotRef} className={box}>
					{drawing}
				</div>
			)}
			{side ? (
				<ChartLegend
					vertical={side === "right"}
					series={series.map((s, i) => ({ name: live ? names[i] : s.name, color: colors[i] }))}
					aria-label={live ? m.chart.seriesGroup : undefined}
					onToggle={live ? toggle : undefined}
					hidden={hidden}
					onHighlight={setHighlight}
					className={cx(
						side === "bottom" ? "justify-center" : "max-w-full flex-none",
						interactive && "gap-0 [&>li]:min-h-9 [&>li]:px-2 pointer-coarse:[&>li]:min-h-11",
					)}
				/>
			) : null}
			{live ? (
				<span className="sr-only" aria-live="polite">
					{active === null
						? ""
						: `${axes[active]}: ${visible.map((si) => `${names[si]} ${write(at(si, active))}`).join(", ")}`}
				</span>
			) : null}
			<ChartTable
				caption={name}
				columns={[labels?.axis ?? m.chart.axis, ...names]}
				rows={axes.map((label, i) => ({ label, values: series.map((_, si) => write(at(si, i))) }))}
			/>
		</figure>
	);
}
