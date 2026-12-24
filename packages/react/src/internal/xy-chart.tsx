"use client";

// Lo común de `BarChart` y `LineChart`: ejes, burbuja, teclado, selección, leyenda y animación.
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
	legendSide,
	numberAt,
	seriesColor,
	textWidth,
	ticks,
} from "./chart.js";
import { type ChartMarkerAt, MarkerLine, MarkerOverlay } from "./chart-marker.js";
import { ChartTip, useTapOutside } from "./chart-tip.js";
import { cx } from "./cx.js";
import { useTween } from "./use-tween.js";
import { useWidth } from "./use-width.js";

/** Las props que comparten `BarChart` y `LineChart`. */
export interface XYChartBaseProps {
	/** Etiquetas del eje horizontal, una por barra o por punto. */
	labels: string[];
	/** Hasta cinco series; el resto, agrupado en «Otros». Sin `color`, la paleta de series en orden. */
	series: ChartSeries[];
	/**
	 * Cómo se escriben los valores: opciones de `Intl.NumberFormat`, como `{ style: "currency", currency: "EUR" }`, o una
	 * función. Desde una página de servidor o en una isla de Astro, el objeto: una función no llega al navegador.
	 */
	format?: ChartFormat;
	/**
	 * Leyenda: `true` o `"top"` encima, `"right"` en columna a la derecha, `false` ninguna. Por defecto, encima con dos
	 * series o más.
	 */
	legend?: ChartLegendPosition;
	/** Títulos de los ejes: `y` va girado a la izquierda y `x` bajo las etiquetas. */
	axisLabels?: AxisTitles;
	/** Ancho del dibujo en px hasta que se mide el contenedor. Después siempre lo ocupa entero. @default 640 */
	width?: number;
	/** Alto del dibujo en px. @default 240 */
	height?: number;
	/** Marcador fijo: línea vertical en una posición, con su punto y la burbuja del valor. */
	marker?: ChartMarkerAt;
	/**
	 * Con `false` es solo un dibujo: no se recorre, no se selecciona y nada recibe el foco. Para maquetas y papel.
	 * @default true
	 */
	interactive?: boolean;
	/** Qué cuenta la gráfica, para lectores de pantalla. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

interface XYChartProps extends XYChartBaseProps {
	kind: "bar" | "line";
	stacked?: boolean;
	area?: boolean;
	name: string;
	/** Posiciones seleccionadas: varias en barras; el principio y el final del tramo en líneas. */
	selection: number[];
	onSelection: (next: number[]) => void;
}

const TICK = { fontSize: 12, fill: "var(--text-tertiary)" } as const;
const TITLE = { ...TICK, fontWeight: 500 } as const;
const TOP = 12;
const RIGHT = 8;
const ascending = (a: number, b: number) => a - b;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/** Rectángulo con las esquinas de arriba (`t`) y de abajo (`b`) redondeadas por separado. */
const bar = (x: number, y: number, w: number, h: number, t: number, b: number) =>
	`M${x} ${y + h - b}V${y + t}q0 ${-t} ${t} ${-t}H${x + w - t}q${t} 0 ${t} ${t}V${y + h - b}q0 ${b} ${-b} ${b}H${x + b}q${-b} 0 ${-b} ${-b}Z`;

export function XYChart({
	kind,
	labels,
	series,
	stacked = false,
	area = false,
	format,
	legend,
	axisLabels,
	width: initialWidth = 640,
	height = 240,
	marker,
	interactive = true,
	name,
	selection,
	onSelection,
	className,
}: XYChartProps) {
	const m = useMessages();
	const id = useId();
	const line = kind === "line";
	const last = labels.length - 1;
	const plotRef = useRef<HTMLDivElement>(null);
	const { width, ready } = useWidth(plotRef, initialWidth);
	// Sin JavaScript no hay controles: serían botones que no responden
	const live = interactive && ready && last >= 0;

	const [hover, setHover] = useState<number | null>(null);
	const [highlight, setHighlight] = useState<number | null>(null);
	const [hiddenState, setHidden] = useState<number[]>([]);
	const [zoom, setZoom] = useState<[number, number] | null>(null);
	/** El tramo mientras se arrastra: se avisa con `onSelect` al soltar. */
	const [drag, setDrag] = useState<{ from: number; to: number } | null>(null);
	const pressed = useRef<number | null>(null);
	const anchor = useRef<number | null>(null);

	const fmt = chartFormatter(format, m.locale);
	const at = (si: number, i: number) => numberAt(series[si]?.data ?? [], i);
	const names = series.map((s, i) => s.name ?? m.chart.seriesNumber(i + 1));
	const colors = series.map((s, i) => seriesColor(i, s.color));
	// Si llegan menos series o menos etiquetas, lo que apuntaba a las que ya no están deja de contar
	const someVisible = series.some((_, i) => !hiddenState.includes(i));
	const hidden = someVisible ? hiddenState : [];
	const visible = series.map((_, i) => i).filter((i) => !hidden.includes(i));
	const [from, to] = zoom && zoom[1] <= last ? zoom : [0, Math.max(0, last)];
	const zoomed = from > 0 || to < last;
	const active = live && hover !== null && hover >= from && hover <= to ? hover : null;
	const total = (i: number) => visible.reduce((sum, si) => sum + at(si, i), 0);

	const chosen = (drag && line ? [drag.from, drag.to] : selection)
		.filter((i) => i >= 0 && i <= last)
		.sort(ascending);
	const [rangeFrom, rangeTo] = chosen;
	const range =
		line && rangeFrom !== undefined && rangeTo !== undefined && rangeFrom !== rangeTo
			? ([rangeFrom, rangeTo] as const)
			: null;

	// Escala: lo que se ve, y nada más
	let min = 0;
	let max = 0;
	for (let i = from; i <= to; i++) {
		let up = 0;
		let down = 0;
		for (const si of visible) {
			const v = at(si, i);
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
	const marks = ticks(min, max);
	const tween = useTween({
		shown: series.map((_, i) => (hidden.includes(i) ? 0 : 1)),
		scale: [marks[0] ?? 0, marks[marks.length - 1] ?? 1],
		span: [from, to],
		grouped: [stacked ? 0 : 1],
		data: series.flatMap((_, si) => labels.map((_l, i) => at(si, i))),
	});
	const shown = (si: number) => tween.shown[si] ?? 1;
	const value = (si: number, i: number) => tween.data[si * labels.length + i] ?? 0;
	const [lo = 0, hi = 1] = tween.scale;
	const [a = 0, b = 0] = tween.span;
	const grouped = tween.grouped[0] ?? 0;

	const markTexts = marks.map(fmt);
	const left = Math.max(...markTexts.map(textWidth)) + 12 + (axisLabels?.y ? 20 : 0);
	const bottom = 28 + (axisLabels?.x ? 20 : 0);
	const plotW = Math.max(1, width - left - RIGHT);
	const plotH = Math.max(1, height - TOP - bottom);
	const slot = plotW / (b - a + 1);
	const xAt = (i: number) => left + slot * (i - a + 0.5);
	const yAt = (v: number) => TOP + (plotH * (hi - v)) / (hi - lo);
	const zero = yAt(0);
	const every = Math.max(1, Math.ceil((Math.max(0, ...labels.map(textWidth)) + 8) / slot));
	const fade = (si: number) => (highlight !== null && highlight !== si ? 0.25 : 1);

	const move = (next: number | null) => {
		if (next !== hover) setHover(next);
	};
	const positionOf = (e: PointerEvent) => {
		const box = e.currentTarget.getBoundingClientRect();
		// La caja puede estar encogida con `transform`: se mide en px del dibujo
		const x = (e.clientX - box.left) * (box.width ? width / box.width : 1);
		return clamp(Math.floor((x - left) / slot + a), from, to);
	};
	const pick = (i: number) =>
		onSelection(
			selection.includes(i) ? selection.filter((s) => s !== i) : [...selection, i].sort(ascending),
		);
	const clear = () => {
		anchor.current = null;
		setDrag(null);
		if (selection.length) onSelection([]);
	};
	const toggle = (si: number) => {
		if (hidden.includes(si)) setHidden(hidden.filter((h) => h !== si));
		// Siempre queda una serie a la vista
		else if (visible.length > 1) setHidden([...hidden, si]);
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
		} else if (e.key === "Escape" && (hover !== null || selection.length)) {
			e.preventDefault();
			setHover(null);
			clear();
		}
	};
	const refocus = () => plotRef.current?.focus({ preventScroll: true });

	const mark = marker && last >= 0 ? clamp(marker.index, 0, last) : null;
	const markSeries = marker ? clamp(marker.series ?? 0, 0, Math.max(0, series.length - 1)) : 0;
	const markShown = mark !== null && mark >= from && mark <= to && (!line || !hidden.includes(markSeries));
	const markValue =
		mark === null
			? 0
			: line
				? at(markSeries, mark)
				: stacked
					? total(mark)
					: Math.max(0, ...visible.map((si) => at(si, mark)));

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
				side === "right" && "flex-none",
				// El mismo alto con y sin botones, para que la página no salte al activarse
				interactive && "-ml-2 gap-0 [&>li]:min-h-9 [&>li]:px-2 pointer-coarse:[&>li]:min-h-11",
			)}
		/>
	) : null;

	const bars = () => {
		const bw = Math.min(32, slot * 0.62);
		const drawn = series.map((_, i) => i).filter((si) => shown(si) > 0.001);
		return labels.map((_, i) => {
			if (xAt(i) < left - slot || xAt(i) > width + slot) return null;
			const x0 = xAt(i) - bw / 2;
			const dim = selection.length && !selection.includes(i) ? 0.3 : 1;
			const v = (si: number) => value(si, i) * shown(si);
			const up = drawn.reduce((sum, si) => sum + Math.max(0, v(si)), 0);
			const down = drawn.reduce((sum, si) => sum + Math.min(0, v(si)), 0);
			// Apiladas: la pila es una sola forma y los tramos se recortan con ella
			const whole = grouped < 0.001;
			const clip = `${id}b${i}`;
			let above = 0;
			let below = 0;
			return (
				// biome-ignore lint/suspicious/noArrayIndexKey: una barra por etiqueta, en orden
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
							// 2 px entre tramos, en el lado que no toca el cero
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
								/>
							);
						})}
					</g>
				</g>
			);
		});
	};

	const lines = () => {
		const dots = new Set([to, active, ...(range ?? []), markShown ? mark : null]);
		return (
			<>
				<clipPath id={`${id}c`}>
					<rect x={left - 6} y={0} width={plotW + 12} height={height} />
				</clipPath>
				{range ? (
					<g data-range="">
						<rect
							x={xAt(range[0])}
							y={TOP}
							width={xAt(range[1]) - xAt(range[0])}
							height={plotH}
							fill="var(--utility-brand-600)"
							opacity={0.1}
							clipPath={`url(#${id}c)`}
						/>
						{range
							.filter((i) => i >= from && i <= to)
							.map((i) => (
								<line
									key={i}
									x1={xAt(i)}
									x2={xAt(i)}
									y1={TOP}
									y2={TOP + plotH}
									stroke="var(--utility-brand-600)"
									strokeWidth={1.5}
								/>
							))}
					</g>
				) : null}
				{active !== null ? (
					<line
						data-guide=""
						x1={xAt(active)}
						x2={xAt(active)}
						y1={TOP}
						y2={TOP + plotH}
						stroke="var(--text-tertiary)"
					/>
				) : null}
				<g clipPath={`url(#${id}c)`}>
					{series
						.map((s, si) => {
							const pts = s.data
								.slice(0, labels.length)
								.map((_, i) => `${xAt(i).toFixed(1)} ${yAt(value(si, i)).toFixed(1)}`);
							if (!pts.length) return null;
							const d = `M${pts.join("L")}`;
							return (
								// biome-ignore lint/suspicious/noArrayIndexKey: el orden de las series es fijo
								<g key={si} opacity={shown(si) * fade(si)}>
									{si === 0 && area ? (
										<>
											<linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
												<stop stopColor={colors[si]} stopOpacity={0.18} />
												<stop offset="1" stopColor={colors[si]} stopOpacity={0} />
											</linearGradient>
											<path
												data-area=""
												d={`${d}L${xAt(pts.length - 1)} ${zero}L${xAt(0)} ${zero}Z`}
												fill={`url(#${id}g)`}
											/>
										</>
									) : null}
									<path
										d={d}
										fill="none"
										stroke={colors[si]}
										strokeWidth={2}
										strokeLinejoin="round"
										strokeLinecap="round"
									/>
								</g>
							);
						})
						// La primera serie, encima de las demás
						.reverse()}
				</g>
				{[...dots].map((i) =>
					i === null || i < from || i > to || last < 0
						? null
						: visible.map((si) =>
								i < (series[si]?.data.length ?? 0) ? (
									<circle
										key={`${i}-${si}`}
										cx={xAt(i)}
										cy={yAt(value(si, i))}
										r={4.5}
										fill={colors[si]}
										stroke="var(--bg-primary)"
										strokeWidth={2}
										opacity={fade(si)}
									/>
								) : null,
							),
				)}
			</>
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
			{!line && active !== null ? (
				<rect
					data-guide=""
					x={xAt(active) - slot / 2}
					y={TOP}
					width={slot}
					height={plotH}
					rx={4}
					fill="var(--bg-tertiary)"
				/>
			) : null}
			{marks.map((v, i) => {
				const y = yAt(v);
				// Mientras cambia la escala, las marcas nuevas pueden caer fuera del dibujo
				if (y < TOP - 1 || y > TOP + plotH + 1) return null;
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
			{labels.map((l, i) =>
				i >= from && i <= to && (to - i) % every === 0 ? (
					<text
						// biome-ignore lint/suspicious/noArrayIndexKey: las etiquetas del eje pueden repetirse
						key={i}
						x={xAt(i)}
						y={height - bottom + 22}
						textAnchor="middle"
						{...TICK}
						{...(i === active || chosen.includes(i)
							? { fill: "var(--text-primary)", fontWeight: 600 }
							: undefined)}
					>
						{l}
					</text>
				) : null,
			)}
			{axisLabels?.y ? (
				<text
					transform={`translate(12 ${TOP + plotH / 2}) rotate(-90)`}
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
			{line ? lines() : bars()}
			{markShown && mark !== null ? (
				<MarkerLine
					x={xAt(mark)}
					top={yAt(markValue)}
					bottom={zero}
					type={marker?.type ?? "line"}
					color={colors[markSeries] ?? "currentColor"}
				/>
			) : null}
		</svg>
	);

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
		const zoomOut = zoomed ? button(m.chart.zoomOut, () => setZoom(null)) : null;
		if (range) {
			const [start, end] = range;
			const sign = (v: number) => (v > 0 ? "+" : v < 0 ? "-" : "");
			return (
				<>
					<span>
						{m.chart.range(labels[start] ?? "", labels[end] ?? "")}:{" "}
						{visible.map((si, k) => {
							const first = at(si, start);
							const diff = at(si, end) - first;
							// Desde cero no hay porcentaje que valga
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
		const sum = chosen.reduce((s, i) => s + total(i), 0);
		const previous = labels[first - 1];
		const diff = first > 0 ? total(first) - total(first - 1) : 0;
		return (
			<>
				<span>
					{strong(
						`${chosen.length === 1 ? labels[first] : m.chart.selectedBars(chosen.length)}: ${fmt(sum)}`,
					)}
					{chosen.length > 1
						? `. ${m.chart.mean(fmt(Math.round((sum / chosen.length) * 100) / 100))}`
						: previous === undefined
							? null
							: `. ${diff === 0 ? m.chart.sameAs(previous) : (diff > 0 ? m.chart.moreThan : m.chart.lessThan)(fmt(Math.abs(diff)), previous)}`}
				</span>
				{button(m.chart.clearSelection, clear)}
			</>
		);
	};

	const drawing = (
		<>
			{svg}
			{live && active !== null && !(drag && drag.from !== drag.to) ? (
				<ChartTip
					title={labels[active] ?? ""}
					rows={visible.map((si) => ({
						color: colors[si] ?? "",
						value: fmt(at(si, active)),
						name: series[si]?.name,
					}))}
					total={
						!line && stacked && visible.length > 1
							? { name: m.chart.total, value: fmt(total(active)) }
							: undefined
					}
					x={xAt(active)}
					width={width}
				/>
			) : marker && markShown && mark !== null ? (
				<MarkerOverlay
					at={marker}
					x={xAt(mark)}
					y={yAt(markValue)}
					width={width}
					height={height}
					value={fmt(markValue)}
					label={labels[mark]}
				/>
			) : null}
		</>
	);

	return (
		<figure
			className={cx(
				"m-0 flex font-body",
				side === "right" ? "flex-row items-start gap-6" : "flex-col gap-3",
				className,
			)}
		>
			{side === "top" ? legendNode : null}
			<div className={cx("@container min-w-0", side === "right" ? "flex-1" : "w-full")}>
				{live ? (
					<div
						ref={plotRef}
						role="application"
						aria-label={name}
						// biome-ignore lint/a11y/noNoninteractiveTabindex: es un control: se recorre con las flechas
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
							// Lo que ocupa el resumen con dos series: al seleccionar, la página no salta
							// shortcut: con más series y poco ancho crece una línea, medirlo si molesta
							line ? "min-h-21 @lg:min-h-16 @3xl:min-h-11" : "min-h-16 @md:min-h-11",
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
							: `${labels[active]}: ${visible.map((si) => `${names[si]} ${fmt(at(si, active))}`).join(", ")}`}
					</span>
				) : null}
				<ChartTable
					caption={name}
					columns={[axisLabels?.x ?? m.chart.axis, ...names]}
					rows={labels.map((label, i) => ({
						label,
						values: series.map((_, si) => fmt(at(si, i))),
					}))}
				/>
			</div>
			{side === "right" ? legendNode : null}
		</figure>
	);
}
