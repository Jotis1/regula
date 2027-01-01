"use client";

// What `BarChart` and `LineChart` share: axes, bubble, keyboard, selection, legend and animation.
import { type KeyboardEvent, type PointerEvent, type ReactNode, useId, useRef, useState } from "react";
import { Button } from "../components/Button.js";
import { ChartLegend } from "../components/ChartLegend.js";
import { useMessages } from "../components/RegulaMessages.js";
import {
	type AxisTitles,
	type ChartFormat,
	type ChartLegendPosition,
	type ChartSeries,
	ChartTable,
	chartFormatter,
	chartPercent,
	FADE,
	legendSide,
	seriesColor,
	textWidth,
	ticks,
	valueAt,
	warnSeries,
	wrapText,
} from "./chart.js";
import { type ChartMarkerAt, MarkerLine, MarkerOverlay } from "./chart-marker.js";
import { ChartTip, GLIDE, NoData, useLinger, useTapOutside } from "./chart-tip.js";
import { cx } from "./cx.js";
import { useHiddenSeries } from "./use-hidden-series.js";
import { useTween } from "./use-tween.js";
import { useWidth } from "./use-width.js";

/** The props that `BarChart` and `LineChart` share. */
export interface XYChartBaseProps {
	/** Labels of the horizontal axis, one for each bar or point. */
	categories: string[];
	/**
	 * Up to five series: group the rest yourself, in one called "Others". Without `color`, the palette of series in
	 * order.
	 */
	series: ChartSeries[];
	/**
	 * How the values are written: `Intl.NumberFormat` options, such as `{ style: "currency", currency: "EUR" }`, or a
	 * function. From a server page or in an Astro island, the object: a function does not reach the browser.
	 */
	format?: ChartFormat;
	/**
	 * Legend: `true` or `"top"` above, `"right"` in a column on the right, `false` none. By default, above with two
	 * series or more. On the right it goes below when the drawing would have less than 320 px.
	 */
	legend?: ChartLegendPosition;
	/** Titles of the axes: `y` goes rotated on the left and `x` under the labels. */
	axisLabels?: AxisTitles;
	/** Width of the drawing in px until the container is measured. After that it always fills it. @default 640 */
	width?: number;
	/** Height of the drawing in px. By default 240, or 44 for each bar in horizontal ones. */
	height?: number;
	/** Fixed marker: a vertical line at a position, with its dot and the bubble with the value. */
	marker?: ChartMarkerAt;
	/** What is shown without data, instead of "Sin datos". */
	empty?: ReactNode;
	/**
	 * With `false` it is only a drawing: it cannot be explored or selected, and nothing takes the focus. For mockups
	 * and paper.
	 * @default true
	 */
	interactive?: boolean;
	/** What the chart tells, for screen readers. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

interface XYChartProps extends XYChartBaseProps {
	kind: "bar" | "line";
	stacked?: boolean;
	orientation?: "vertical" | "horizontal";
	area?: boolean;
	name: string;
	/** Selected positions: several in bars; the start and the end of the stretch in lines. */
	selection: number[];
	onSelection: (next: number[]) => void;
}

const TICK = { fontSize: 12, fill: "var(--text-tertiary)" } as const;
const TITLE = { ...TICK, fontWeight: 500 } as const;
const TOP = 12;
/** From the marked point to the top of its bubble, with its two lines. */
const MARK_ROOM = 68;
const RIGHT = 8;
/** Height of a horizontal bar with its space: enough for a finger. */
const ROW = 44;
const LINE = 14;
const ascending = (a: number, b: number) => a - b;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/** Rectangle with the top (`t`) and bottom (`b`) corners rounded separately. */
const bar = (x: number, y: number, w: number, h: number, t: number, b: number) =>
	`M${x} ${y + h - b}V${y + t}q0 ${-t} ${t} ${-t}H${x + w - t}q${t} 0 ${t} ${t}V${y + h - b}q0 ${b} ${-b} ${b}H${x + b}q${-b} 0 ${-b} ${-b}Z`;

export function XYChart({
	kind,
	categories,
	series,
	stacked = false,
	orientation,
	area = false,
	format,
	legend,
	axisLabels,
	width: initialWidth = 640,
	height: givenHeight,
	marker,
	empty,
	interactive = true,
	name,
	selection,
	onSelection,
	className,
}: XYChartProps) {
	const m = useMessages();
	const id = useId();
	const line = kind === "line";
	const horizontal = !line && orientation === "horizontal";
	warnSeries(line ? "LineChart" : "BarChart", series);
	const last = categories.length - 1;
	const plotRef = useRef<HTMLDivElement>(null);
	const { width, ready } = useWidth(plotRef, initialWidth);
	const at = (si: number, i: number) => valueAt(series[si]?.data ?? [], i);
	const isEmpty = !categories.some((_, i) => series.some((_s, si) => at(si, i) !== null));
	// Without JavaScript there are no controls: they would be buttons that do not respond
	const live = interactive && ready && !isEmpty;

	const [hover, setHover] = useState<number | null>(null);
	const [highlight, setHighlight] = useState<number | null>(null);
	const { hidden, visible, toggle } = useHiddenSeries(series);
	const [zoom, setZoom] = useState<[number, number] | null>(null);
	/** The stretch while it is dragged: `onSelect` is called on release. */
	const [drag, setDrag] = useState<{ from: number; to: number } | null>(null);
	const pressed = useRef<number | null>(null);
	const anchor = useRef<number | null>(null);

	const fmt = chartFormatter(format, m.locale);
	const write = (v: number | null) => (v === null ? m.chart.noData : fmt(v));
	const names = series.map((s, i) => s.name ?? m.chart.seriesNumber(i + 1));
	const colors = series.map((s, i) => seriesColor(i, s.color));
	// If fewer labels arrive, what pointed to the ones that are gone stops counting
	const selected = selection.filter((i) => i >= 0 && i <= last);
	const [from, to] = zoom && zoom[1] <= last ? zoom : [0, Math.max(0, last)];
	const zoomed = from > 0 || to < last;
	const active = live && hover !== null && hover >= from && hover <= to ? hover : null;
	const look = useLinger(active);
	// While a stretch is measured there is no bubble
	const tip = useLinger(drag && drag.from !== drag.to ? null : active);
	const tipAt = tip.at ?? 0;
	/** The sum of what there is; without any value, `null`. */
	const add = (values: (number | null)[]) =>
		values.reduce((sum, v) => (v === null ? sum : (sum ?? 0) + v), null);
	const total = (i: number) => add(visible.map((si) => at(si, i)));

	const chosen = (drag && line ? [drag.from, drag.to] : [...selected]).sort(ascending);
	const [rangeFrom, rangeTo] = chosen;
	const range =
		line && rangeFrom !== undefined && rangeTo !== undefined && rangeFrom !== rangeTo
			? ([rangeFrom, rangeTo] as const)
			: null;
	/** The last stretch measured, for it to fade when it is taken away. */
	const [held, setHeld] = useState<readonly [number, number]>([0, 0]);
	if (range && (range[0] !== held[0] || range[1] !== held[1])) setHeld(range);

	// Scale: what is seen, and nothing else
	let min = 0;
	let max = 0;
	for (let i = from; i <= to; i++) {
		let up = 0;
		let down = 0;
		for (const si of visible) {
			const v = at(si, i) ?? 0;
			if (stacked && !line) {
				if (v > 0) up += v;
				else down += v;
			} else {
				up = Math.max(up, v);
				down = Math.min(down, v);
			}
		}
		min = Math.min(min, down);
		max = Math.max(max, up);
	}
	// Without data, any scale would be made up
	const marks = isEmpty ? [] : ticks(min, max);
	const tween = useTween({
		shown: series.map((_, i) => (hidden.includes(i) ? 0 : 1)),
		scale: [marks[0] ?? 0, marks[marks.length - 1] ?? 1],
		span: [from, to],
		grouped: [stacked ? 0 : 1],
		data: series.flatMap((_, si) => categories.map((_l, i) => at(si, i) ?? 0)),
	});
	const shown = (si: number) => tween.shown[si] ?? 1;
	const value = (si: number, i: number) => tween.data[si * categories.length + i] ?? 0;
	const [lo = 0, hi = 1] = tween.scale;
	const [a = 0, b = 0] = tween.span;
	const grouped = tween.grouped[0] ?? 0;

	const markTexts = marks.map(fmt);
	const markW = Math.max(0, ...markTexts.map(textWidth));
	const wide = Math.max(0, ...categories.map(textWidth));
	const count = b - a + 1;
	// In horizontal, the names go in a column on the left, of 40 % at most
	const rowH = givenHeight === undefined ? ROW : givenHeight / count;
	const nameLines = categories.map((l) =>
		horizontal ? wrapText(l, Math.floor((width * 0.4) / 7), rowH < 32 ? 1 : 2) : [l],
	);
	const left =
		(horizontal ? Math.max(0, ...nameLines.flat().map(textWidth)) : markW) +
		12 +
		(axisLabels?.y ? 20 : 0);
	const right = horizontal
		? Math.max(RIGHT, textWidth(markTexts[markTexts.length - 1] ?? "") / 2 + 4)
		: RIGHT;
	const plotW = Math.max(1, width - left - right);
	// Under vertical bars, two lines before leaving a name out
	const column = plotW / count;
	const split = !line && !horizontal && wide + 8 > column && column >= 40;
	if (split)
		for (const [i, l] of categories.entries())
			nameLines[i] = wrapText(l, Math.floor((column - 4) / 6.5), 2);
	const bottom = 28 + (axisLabels?.x ? 20 : 0) + (split && nameLines.some((l) => l[1]) ? LINE : 0);
	const top = horizontal ? 4 : TOP;
	const height = givenHeight ?? (horizontal ? top + ROW * Math.max(3, categories.length) + bottom : 240);
	const plotH = Math.max(1, height - top - bottom);
	// The drawing is worked out in vertical: `xAt` goes along the labels and `yAt` along the values. The horizontal one is
	// the same, turned: a point (x, y) is seen in (width - y, x)
	const [start, along] = horizontal ? [top, plotH] : [left, plotW];
	const [ceiling, across] = horizontal ? [right, plotW] : [top, plotH];
	const slot = along / count;
	const xAt = (i: number) => start + slot * (i - a + 0.5);
	const yAt = (v: number) => ceiling + (across * (hi - v)) / (hi - lo);
	const zero = yAt(0);
	// The last label moves to the left when it does not fit, and needs that space too
	const push = Math.max(0, textWidth(categories[to] ?? "") / 2 - RIGHT - slot / 2);
	const every = split ? 1 : Math.max(1, Math.ceil(horizontal ? 16 / slot : (wide + 8 + push) / slot));
	// The numbers of a horizontal scale are skipped from the zero
	const markEvery = horizontal
		? Math.max(1, Math.ceil((markW + 8) / (plotW / Math.max(1, marks.length - 1))))
		: 1;
	const fade = (si: number) => (highlight !== null && highlight !== si ? 0.25 : 1);

	const move = (next: number | null) => {
		if (next !== hover) setHover(next);
	};
	const positionOf = (e: PointerEvent) => {
		const box = e.currentTarget.getBoundingClientRect();
		// The box may be shrunk with `transform`: it is measured in px of the drawing
		const x = horizontal
			? (e.clientY - box.top) * (box.height ? height / box.height : 1)
			: (e.clientX - box.left) * (box.width ? width / box.width : 1);
		return clamp(Math.floor((x - start) / slot + a), from, to);
	};
	const pick = (i: number) =>
		onSelection(
			selected.includes(i) ? selected.filter((s) => s !== i) : [...selected, i].sort(ascending),
		);
	const clear = () => {
		anchor.current = null;
		setDrag(null);
		if (selected.length) onSelection([]);
	};
	useTapOutside(plotRef, live && hover !== null, () => setHover(null));

	const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
		if (e.button) return;
		const i = positionOf(e);
		pressed.current = i;
		move(i);
		if (!line) return;
		e.currentTarget.setPointerCapture?.(e.pointerId);
		setDrag({ from: i, to: i });
	};
	const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
		const i = positionOf(e);
		move(i);
		if (drag && drag.to !== i) setDrag({ ...drag, to: i });
	};
	const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
		const start = pressed.current;
		pressed.current = null;
		if (start === null) return;
		const end = positionOf(e);
		if (!line) {
			if (start === end) pick(end);
			return;
		}
		setDrag(null);
		if (start !== end) onSelection([start, end].sort(ascending));
		else clear();
	};
	const onPointerCancel = () => {
		pressed.current = null;
		setDrag(null);
		setHover(null);
	};
	const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		const current = active ?? to;
		const next = {
			ArrowLeft: current - 1,
			ArrowRight: current + 1,
			...(horizontal ? { ArrowUp: current - 1, ArrowDown: current + 1 } : undefined),
			Home: from,
			End: to,
		}[e.key];
		if (next !== undefined) {
			e.preventDefault();
			const i = clamp(next, from, to);
			setHover(i);
			if (!line) return;
			if (!e.shiftKey) {
				anchor.current = null;
				return;
			}
			anchor.current ??= current;
			onSelection(anchor.current === i ? [] : [anchor.current, i].sort(ascending));
		} else if ((e.key === "Enter" || e.key === " ") && !line) {
			e.preventDefault();
			setHover(current);
			pick(current);
		} else if (e.key === "Escape" && (hover !== null || selected.length)) {
			e.preventDefault();
			setHover(null);
			clear();
		}
	};
	const refocus = () => plotRef.current?.focus({ preventScroll: true });

	const mark = marker && last >= 0 ? clamp(marker.index, 0, last) : null;
	const markSeries = marker ? clamp(marker.series ?? 0, 0, Math.max(0, series.length - 1)) : 0;
	const markValue =
		mark === null
			? null
			: line
				? at(markSeries, mark)
				: stacked || total(mark) === null
					? total(mark)
					: Math.max(0, ...visible.map((si) => at(si, mark) ?? 0));
	const markShown =
		mark !== null &&
		markValue !== null &&
		mark >= from &&
		mark <= to &&
		(!line || !hidden.includes(markSeries));

	const side = legendSide(legend, series.length);
	const legendNode = side ? (
		<ChartLegend
			vertical={side === "right"}
			series={series.map((s, i) => ({ name: live ? names[i] : s.name, color: colors[i] }))}
			aria-label={live ? m.chart.seriesGroup : undefined}
			onToggle={live ? toggle : undefined}
			hidden={hidden}
			onHighlight={setHighlight}
			className={cx(
				side === "right" && "max-w-full flex-none",
				// The same height with and without buttons, so that the page does not jump when they turn on
				interactive && "-ml-2 gap-0 [&>li]:min-h-9 [&>li]:px-2 pointer-coarse:[&>li]:min-h-11",
			)}
		/>
	) : null;

	const bars = () => {
		const bw = Math.min(32, slot * 0.62);
		const drawn = series.map((_, i) => i).filter((si) => shown(si) > 0.001);
		return categories.map((_, i) => {
			if (xAt(i) < start - slot || xAt(i) > start + along + slot + RIGHT) return null;
			const x0 = xAt(i) - bw / 2;
			const dim = selected.length && !selected.includes(i) ? 0.3 : 1;
			const v = (si: number) => value(si, i) * shown(si);
			const up = drawn.reduce((sum, si) => sum + Math.max(0, v(si)), 0);
			const down = drawn.reduce((sum, si) => sum + Math.min(0, v(si)), 0);
			// Stacked: the stack is a single shape and the segments are clipped with it
			const whole = grouped < 0.001;
			const clip = `${id}b${i}`;
			let above = 0;
			let below = 0;
			return (
				// biome-ignore lint/suspicious/noArrayIndexKey: one bar for each label, in order
				<g key={i} data-bar={i}>
					{whole ? (
						<clipPath id={clip}>
							<path
								d={bar(
									x0,
									yAt(up),
									bw,
									yAt(down) - yAt(up),
									Math.min(4, zero - yAt(up)),
									Math.min(4, yAt(down) - zero),
								)}
							/>
						</clipPath>
					) : null}
					<g clipPath={whole ? `url(#${clip})` : undefined}>
						{drawn.map((si, k) => {
							const n = v(si);
							if (!n) return null;
							const base = n > 0 ? above : below;
							if (n > 0) above += n;
							else below += n;
							const outer = Math.abs(n > 0 ? above - up : below - down) < 1e-6 * (hi - lo);
							const mix = (one: number, other: number) => one + (other - one) * grouped;
							const lane = bw / drawn.length;
							const h = mix(Math.abs(yAt(base + n) - yAt(base)), Math.abs(yAt(n) - zero));
							const y = mix(Math.min(yAt(base + n), yAt(base)), Math.min(yAt(n), zero));
							const w = mix(bw, Math.max(1, lane - 2));
							// 2 px between segments, on the side that does not touch zero
							const gap = outer || h < 4 ? 0 : 2 * (1 - grouped);
							const r = Math.min(4 * grouped, h / 2, w / 2);
							return (
								<path
									key={si}
									d={bar(
										mix(x0, x0 + k * lane),
										n > 0 ? y + gap : y,
										w,
										h - gap,
										n > 0 ? r : 0,
										n > 0 ? 0 : r,
									)}
									fill={colors[si]}
									opacity={Math.min(dim, fade(si))}
									className={FADE}
								/>
							);
						})}
					</g>
				</g>
			);
		});
	};

	const lines = () => {
		const spots = [active, ...(range ?? []), markShown ? mark : null];
		/** The last value in view, where the line ends. */
		const endOf = (si: number) => {
			for (let i = to; i >= from; i--) if (at(si, i) !== null) return i;
			return null;
		};
		/** The positions with data, in stretches: the line stops where there is none. */
		const stretches = (si: number) => {
			const out: number[][] = [];
			for (const i of categories.keys()) {
				if (at(si, i) === null) continue;
				const run = out[out.length - 1];
				if (run && run[run.length - 1] === i - 1) run.push(i);
				else out.push([i]);
			}
			return out;
		};
		const measured = range ?? held;
		return (
			<>
				<clipPath id={`${id}c`}>
					<rect x={left - 6} y={0} width={plotW + 12} height={height} />
				</clipPath>
				{live || range ? (
					// It stays without being seen, to fade when the selection is taken away
					<g data-range={range ? "" : undefined} className={FADE} opacity={range ? 1 : 0}>
						<rect
							x={xAt(measured[0])}
							y={TOP}
							width={xAt(measured[1]) - xAt(measured[0])}
							height={plotH}
							fill="var(--utility-brand-600)"
							opacity={0.1}
							clipPath={`url(#${id}c)`}
						/>
						{measured.map((i, k) =>
							i >= from && i <= to ? (
								<line
									// biome-ignore lint/suspicious/noArrayIndexKey: the start and the end
									key={k}
									x1={xAt(i)}
									x2={xAt(i)}
									y1={TOP}
									y2={TOP + plotH}
									stroke="var(--utility-brand-600)"
									strokeWidth={1.5}
								/>
							) : null,
						)}
					</g>
				) : null}
				{look.at !== null ? (
					<line
						key={look.turn}
						data-guide={look.on ? "" : undefined}
						y1={TOP}
						y2={TOP + plotH}
						stroke="var(--text-tertiary)"
						opacity={look.on ? 1 : 0}
						className={GLIDE}
						style={{ transform: `translateX(${xAt(look.at)}px)` }}
					/>
				) : null}
				<g clipPath={`url(#${id}c)`}>
					{series
						.map((_, si) => {
							const runs = stretches(si).map((run) => ({
								first: run[0] ?? 0,
								end: run[run.length - 1] ?? 0,
								d: `M${run.map((i) => `${xAt(i).toFixed(1)} ${yAt(value(si, i)).toFixed(1)}`).join("L")}`,
							}));
							if (!runs.length) return null;
							return (
								// biome-ignore lint/suspicious/noArrayIndexKey: the order of the series is fixed
								<g key={si} opacity={shown(si)}>
									<g className={FADE} opacity={fade(si)}>
										{si === 0 && area ? (
											<>
												<linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
													<stop stopColor={colors[si]} stopOpacity={0.18} />
													<stop offset="1" stopColor={colors[si]} stopOpacity={0} />
												</linearGradient>
												<path
													data-area=""
													d={runs
														.map(
															(r) =>
																`${r.d}L${xAt(r.end)} ${zero}L${xAt(r.first)} ${zero}Z`,
														)
														.join("")}
													fill={`url(#${id}g)`}
												/>
											</>
										) : null}
										<path
											d={runs.map((r) => r.d).join("")}
											fill="none"
											stroke={colors[si]}
											strokeWidth={2}
											strokeLinejoin="round"
											strokeLinecap="round"
										/>
										{/* A value between two gaps has no line: a point */}
										{runs.map((r) =>
											r.first === r.end ? (
												<circle
													key={r.first}
													data-alone=""
													cx={xAt(r.first)}
													cy={yAt(value(si, r.first))}
													r={3}
													fill={colors[si]}
												/>
											) : null,
										)}
									</g>
								</g>
							);
						})
						// The first series, on top of the others
						.reverse()}
				</g>
				{visible.map((si) =>
					[...new Set([endOf(si), ...spots])].map((i) =>
						i === null || i < from || i > to || at(si, i) === null ? null : (
							<circle
								key={`${i}-${si}`}
								cx={xAt(i)}
								cy={yAt(value(si, i))}
								r={4.5}
								fill={colors[si]}
								stroke="var(--bg-primary)"
								strokeWidth={2}
								opacity={fade(si)}
								className={FADE}
							/>
						),
					),
				)}
			</>
		);
	};

	const guide =
		!line && look.at !== null ? (
			<rect
				key={look.turn}
				data-guide={look.on ? "" : undefined}
				opacity={look.on ? 1 : 0}
				className={GLIDE}
				style={{ transform: `translateX(${xAt(look.at) - slot / 2}px)` }}
				y={ceiling}
				width={slot}
				height={across}
				rx={4}
				fill="var(--bg-tertiary)"
			/>
		) : null;
	const turn = horizontal ? `translate(${width} 0) rotate(90)` : undefined;
	const zeroMark = marks.indexOf(0);
	const nameText = (i: number, lines: string[]) => {
		const strong =
			i === active || chosen.includes(i) ? { fill: "var(--text-primary)", fontWeight: 600 } : undefined;
		const [text = "", second] = lines;
		let x = horizontal ? left - 12 : xAt(i);
		let y = height - bottom + 22;
		let anchor: "start" | "middle" | "end" = horizontal ? "end" : "middle";
		if (horizontal) y = xAt(i) + 4 - (second ? LINE / 2 : 0);
		else if (split) y = height - bottom + 18;
		// The first and the last do not go out of the drawing
		else if (x + textWidth(text) / 2 > width) [x, anchor] = [width, "end"];
		else if (x < textWidth(text) / 2) [x, anchor] = [0, "start"];
		return (
			<text key={i} data-label="" x={x} y={y} textAnchor={anchor} {...TICK} {...strong}>
				{second ? (
					<>
						<tspan x={x}>{text}</tspan>
						<tspan x={x} dy={LINE}>
							{second}
						</tspan>
					</>
				) : (
					text
				)}
			</text>
		);
	};

	const svg = (
		<svg
			viewBox={`0 0 ${width} ${height}`}
			className="block size-full overflow-visible"
			role={live ? undefined : "img"}
			aria-label={live ? undefined : name}
			aria-hidden={live || undefined}
		>
			{horizontal ? <g transform={turn}>{guide}</g> : guide}
			{marks.map((v, i) => {
				const y = yAt(v);
				// While the scale changes, the new marks can fall outside the drawing
				if (y < ceiling - 1 || y > ceiling + across + 1) return null;
				if (horizontal)
					return (
						<g key={v}>
							<line
								x1={width - y}
								x2={width - y}
								y1={top}
								y2={top + plotH}
								stroke={
									v === 0 && lo < 0 ? "var(--border-primary)" : "var(--border-secondary)"
								}
							/>
							{(i - zeroMark) % markEvery === 0 ? (
								<text x={width - y} y={height - bottom + 20} textAnchor="middle" {...TICK}>
									{markTexts[i]}
								</text>
							) : null}
						</g>
					);
				return (
					<g key={v}>
						<line
							x1={left}
							x2={width - RIGHT}
							y1={y}
							y2={y}
							stroke={v === 0 && lo < 0 ? "var(--border-primary)" : "var(--border-secondary)"}
						/>
						<text x={left - 8} y={y + 4} textAnchor="end" {...TICK}>
							{markTexts[i]}
						</text>
					</g>
				);
			})}
			{nameLines.map((lines, i) =>
				i >= from && i <= to && (horizontal ? i : to - i) % every === 0 ? nameText(i, lines) : null,
			)}
			{axisLabels?.y ? (
				<text
					transform={`translate(12 ${top + plotH / 2}) rotate(-90)`}
					textAnchor="middle"
					{...TITLE}
				>
					{axisLabels.y}
				</text>
			) : null}
			{axisLabels?.x ? (
				<text x={left + plotW / 2} y={height - 4} textAnchor="middle" {...TITLE}>
					{axisLabels.x}
				</text>
			) : null}
			{line ? lines() : horizontal ? <g transform={turn}>{bars()}</g> : bars()}
			{markShown && mark !== null && !horizontal ? (
				<MarkerLine
					x={xAt(mark)}
					top={yAt(markValue ?? 0)}
					bottom={zero}
					type={marker?.variant ?? "line"}
					color={colors[markSeries] ?? "currentColor"}
				/>
			) : null}
		</svg>
	);

	const apart = !line && !stacked && visible.length > 1;
	const summary = (): ReactNode => {
		const strong = (text: string) => <strong className="font-semibold text-primary">{text}</strong>;
		const button = (text: string, onClick: () => void) => (
			<Button
				size="sm"
				hierarchy="secondary"
				onClick={() => {
					onClick();
					refocus();
				}}
			>
				{text}
			</Button>
		);
		const sign = (v: number) => (v > 0 ? "+" : v < 0 ? "-" : "");
		const zoomOut = zoomed ? button(m.chart.zoomOut, () => setZoom(null)) : null;
		if (range) {
			const [start, end] = range;
			return (
				<>
					<span>
						{m.chart.range(categories[start] ?? "", categories[end] ?? "")}:{" "}
						{visible.map((si, k) => {
							const first = at(si, start);
							const second = at(si, end);
							if (first === null || second === null)
								return (
									<span key={si}>
										{k ? ", " : ""}
										{names[si]} {strong(m.chart.noData)}
									</span>
								);
							const diff = second - first;
							// From zero no percentage makes sense
							const ratio = first
								? ` (${sign(diff)}${chartPercent(Math.abs(diff / first), m.locale)})`
								: "";
							return (
								<span key={si}>
									{k ? ", " : ""}
									{names[si]} {strong(`${sign(diff)}${fmt(Math.abs(diff))}${ratio}`)}
								</span>
							);
						})}
					</span>
					{button(m.chart.zoomIn, () => {
						setZoom([start, end]);
						setHover(null);
						clear();
					})}
					{button(m.chart.clearSelection, clear)}
					{zoomOut}
				</>
			);
		}
		if (line) return zoomOut ?? <span>{m.chart.measureHint}</span>;
		const [first] = chosen;
		if (first === undefined) return <span>{m.chart.selectHint}</span>;
		const one = chosen.length === 1;
		const title = one ? (categories[first] ?? "") : m.chart.selectedBars(chosen.length);
		const previous = categories[first - 1];
		const away = button(m.chart.clearSelection, clear);
		// Side by side, the series are compared: adding income and expenses says nothing
		if (apart)
			return (
				<>
					<span>
						{one && previous !== undefined ? m.chart.versus(title, previous) : title}:{" "}
						{visible.map((si, k) => {
							const sum = add(chosen.map((i) => at(si, i)));
							const before = one ? at(si, first - 1) : null;
							const diff = sum === null || before === null ? null : sum - before;
							return (
								<span key={si}>
									{k ? ", " : ""}
									{names[si]} {strong(write(sum))}
									{diff === null ? "" : ` (${sign(diff)}${fmt(Math.abs(diff))})`}
								</span>
							);
						})}
					</span>
					{away}
				</>
			);
		const totals = chosen.map(total);
		const sum = add(totals);
		const before = one && first > 0 ? total(first - 1) : null;
		const diff = sum === null || before === null ? null : sum - before;
		const mean = sum === null ? null : sum / totals.filter((v) => v !== null).length;
		return (
			<>
				<span>
					{strong(`${title}: ${write(sum)}`)}
					{one
						? diff === null || previous === undefined
							? null
							: `. ${diff === 0 ? m.chart.sameAs(previous) : (diff > 0 ? m.chart.moreThan : m.chart.lessThan)(fmt(Math.abs(diff)), previous)}`
						: mean === null
							? null
							: `. ${m.chart.mean(fmt(Math.round(mean * 100) / 100))}`}
				</span>
				{away}
			</>
		);
	};

	const drawing = (
		<>
			{svg}
			{tip.at !== null ? (
				<ChartTip
					key={tip.turn}
					shown={tip.on}
					title={categories[tip.at] ?? ""}
					rows={visible.map((si) => ({
						color: colors[si] ?? "",
						value: write(at(si, tipAt)),
						name: series[si]?.name,
					}))}
					total={
						!line && stacked && visible.length > 1 && total(tipAt) !== null
							? { name: m.chart.total, value: write(total(tipAt)) }
							: undefined
					}
					width={width}
					{...(horizontal
						? // Under its row, or above when it does not fit
							{
								x: width - zero,
								y: xAt(tipAt) + slot / 2,
								above: xAt(tipAt) - slot / 2,
								height,
							}
						: { x: xAt(tipAt) })}
				/>
			) : null}
			{!tip.on && marker && markShown && mark !== null && markValue !== null ? (
				<MarkerOverlay
					at={marker}
					x={horizontal ? width - yAt(markValue) : xAt(mark)}
					y={horizontal ? xAt(mark) : yAt(markValue)}
					width={width}
					height={height}
					value={fmt(markValue)}
					label={categories[mark]}
				/>
			) : null}
			{isEmpty ? <NoData>{empty ?? m.chart.noData}</NoData> : null}
		</>
	);

	// The bubble of a high point goes over the drawing: there is room for it below the legend
	const markRoom =
		side === "top" && mark !== null && markValue !== null
			? Math.max(0, MARK_ROOM - (horizontal ? xAt(mark) : yAt(markValue)))
			: 0;

	return (
		<figure
			className={cx(
				"m-0 flex w-full font-body",
				// On the right, the legend goes below by itself when there are no 320 px left for the drawing
				side === "right" ? "flex-row flex-wrap items-start gap-x-6 gap-y-3" : "flex-col gap-3",
				className,
			)}
		>
			{side === "top" ? legendNode : null}
			<div
				className={cx("@container min-w-0", side === "right" ? "flex-[1_1_320px]" : "w-full")}
				style={markRoom ? { marginTop: markRoom } : undefined}
			>
				{live ? (
					<div
						ref={plotRef}
						role="application"
						aria-label={name}
						// biome-ignore lint/a11y/noNoninteractiveTabindex: it is a control: the arrow keys go through it
						tabIndex={0}
						className={cx(
							"relative touch-pan-y rounded-md outline-none select-none focus-visible:shadow-focus-ring",
							line ? "cursor-crosshair" : "cursor-pointer",
						)}
						style={{ height }}
						onPointerDown={onPointerDown}
						onPointerMove={onPointerMove}
						onPointerUp={onPointerUp}
						onPointerCancel={onPointerCancel}
						onPointerLeave={(e) => {
							if (e.pointerType === "touch" || drag) return;
							pressed.current = null;
							setHover(null);
						}}
						onFocus={(e) => {
							if (hover === null && e.currentTarget.matches(":focus-visible")) setHover(to);
						}}
						onBlur={() => setHover(null)}
						onKeyDown={onKeyDown}
					>
						{drawing}
					</div>
				) : (
					<div ref={plotRef} className="relative" style={{ height }}>
						{drawing}
					</div>
				)}
				{interactive ? (
					<div
						className={cx(
							"mt-2 flex flex-wrap content-start items-center gap-x-3 gap-y-2 text-sm text-tertiary",
							// What the summary takes with two series: on selecting, the page does not jump
							// shortcut: with more series and little width it grows one line, measure it if it is a nuisance
							line || apart ? "min-h-21 @lg:min-h-16 @3xl:min-h-11" : "min-h-16 @md:min-h-11",
						)}
						aria-live="polite"
					>
						{live ? summary() : null}
					</div>
				) : null}
				{live ? (
					<span className="sr-only" aria-live="polite">
						{active === null
							? ""
							: `${categories[active]}: ${visible.map((si) => `${names[si]} ${write(at(si, active))}`).join(", ")}`}
					</span>
				) : null}
				<ChartTable
					caption={name}
					columns={[(horizontal ? axisLabels?.y : axisLabels?.x) ?? m.chart.axis, ...names]}
					rows={categories.map((label, i) => ({
						label,
						values: series.map((_, si) => write(at(si, i))),
					}))}
				/>
			</div>
			{side === "right" ? legendNode : null}
		</figure>
	);
}
