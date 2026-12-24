"use client";

import { type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import {
	type ChartFormat,
	type ChartSeries,
	ChartTable,
	chartFormatter,
	numberAt,
	seriesColor,
	ticks,
} from "../internal/chart.js";
import { ChartTip, useTapOutside } from "../internal/chart-tip.js";
import { cx } from "../internal/cx.js";
import { useTween } from "../internal/use-tween.js";
import { useWidth } from "../internal/use-width.js";
import { ChartLegend } from "./ChartLegend.js";
import { useMessages } from "./RegulaMessages.js";

export interface RadarChartProps {
	/** Los ejes, en el sentido de las agujas del reloj desde arriba: «Lun», «Mar»… */
	axes: string[];
	/** Hasta cinco series, con un valor por eje. Sin `color`, la paleta de series en orden. */
	series: ChartSeries[];
	/** Valor del borde exterior. Por defecto, un techo redondo del mayor valor. */
	max?: number;
	/** Polígonos de la rejilla. Por defecto, los que dan números redondos. */
	levels?: number;
	/**
	 * Leyenda: `"bottom"` debajo, `"right"` en columna a la derecha, `false` ninguna. Por defecto, debajo con dos series
	 * o más.
	 */
	legend?: false | "bottom" | "right";
	/** Cómo se escriben los valores: opciones de `Intl.NumberFormat` (desde el servidor o en una isla) o una función. */
	format?: ChartFormat;
	/**
	 * Con `false` es solo un dibujo: no se recorre y nada recibe el foco. Para maquetas y papel.
	 * @default true
	 */
	interactive?: boolean;
	/** Qué cuenta la gráfica, para lectores de pantalla. @default "Gráfica de radar" */
	"aria-label"?: string;
	/** Cabeceras de la tabla de valores para lectores de pantalla, para sustituirlas. */
	labels?: { axis?: string; series?: (n: number) => string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// El lienzo del Figma (`_Radar chart`): 392 × 372, centro a 7 px por debajo de la mitad y 152 de radio
const W = 392;
const H = 372;
const CY = H / 2 + 7;
const R = 152;
const TURN = 2 * Math.PI;

/**
 * Gráfica de radar (Figma `Radar chart`, `1084:7362`): una serie por polígono sobre ejes que salen del centro. Cada eje se
 * recorre para comparar las series, y lleva sus valores en una tabla para lectores.
 */
export function RadarChart({
	axes,
	series,
	max,
	levels,
	legend,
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
	const live = interactive && ready && n > 0;
	const [hover, setHover] = useState<number | null>(null);
	const [highlight, setHighlight] = useState<number | null>(null);
	const [hiddenState, setHidden] = useState<number[]>([]);
	const hidden = series.some((_, i) => !hiddenState.includes(i)) ? hiddenState : [];
	const visible = series.map((_, i) => i).filter((i) => !hidden.includes(i));
	const active = live && hover !== null && hover < n ? hover : null;
	const colors = series.map((s, i) => seriesColor(i, s.color));
	const names = series.map((s, i) => s.name ?? (labels?.series ?? m.chart.seriesNumber)(i + 1));
	const at = (si: number, i: number) => numberAt(series[si]?.data ?? [], i);

	const round = ticks(0, Math.max(0, ...visible.flatMap((si) => axes.map((_, i) => at(si, i)))));
	const goal = max ?? round[round.length - 1] ?? 1;
	const count = levels ?? (max === undefined ? round.length - 1 : 5);
	const marks = Array.from({ length: count }, (_, k) => Number(((goal * (k + 1)) / count).toPrecision(12)));
	const tween = useTween({
		top: [goal],
		shown: series.map((_, i) => (hidden.includes(i) ? 0 : 1)),
		data: series.flatMap((_, si) => axes.map((_a, i) => at(si, i))),
	});
	const top = tween.top[0] || 1;

	const cx0 = width / 2;
	const radius = Math.max(1, Math.min(R, width / 2 - 44));
	const point = (i: number, r: number) => {
		const a = (TURN * i) / n;
		return [cx0 + r * Math.sin(a), CY - r * Math.cos(a)] as const;
	};
	const reach = (v: number) => (radius * Math.max(0, Math.min(top, v))) / top;
	const polygon = (r: (i: number) => number) =>
		axes
			.map((_, i) =>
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
		const y = (e.clientY - box.top) * k - CY;
		if (Math.hypot(x, y) > radius + 32) {
			setHover(null);
			return;
		}
		setHover(Math.round((((Math.atan2(x, -y) + TURN) % TURN) / TURN) * n) % n);
	};
	const onKeyDown = (e: KeyboardEvent) => {
		const current = active ?? 0;
		const next = {
			ArrowRight: (current + 1) % n,
			ArrowDown: (current + 1) % n,
			ArrowLeft: (current - 1 + n) % n,
			ArrowUp: (current - 1 + n) % n,
			Home: 0,
			End: n - 1,
		}[e.key];
		if (next !== undefined) setHover(next);
		else if (e.key === "Escape" && hover !== null) setHover(null);
		else return;
		e.preventDefault();
	};

	const drawing = (
		<>
			<svg
				viewBox={`0 0 ${width} ${H}`}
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
				{axes.map((label, i) => {
					const [x, y] = point(i, radius);
					const [lx, ly] = point(i, radius + 18);
					const cos = (lx - cx0) / (radius + 18);
					const sin = (ly - CY) / (radius + 18);
					return (
						// biome-ignore lint/suspicious/noArrayIndexKey: los ejes pueden repetir nombre; el orden es fijo
						<g key={i}>
							<line
								x1={cx0}
								y1={CY}
								x2={x}
								y2={y}
								stroke={i === active ? "var(--text-tertiary)" : "var(--border-secondary)"}
							/>
							<text
								x={lx}
								y={ly + 4 + sin * 6}
								textAnchor={Math.abs(cos) < 0.15 ? "middle" : cos > 0 ? "start" : "end"}
								fontSize={14}
								fontWeight={i === active ? 600 : 500}
								fill={i === active ? "var(--text-primary)" : "var(--text-tertiary)"}
							>
								{label}
							</text>
						</g>
					);
				})}
				{series.map((_, si) => (
					<polygon
						// biome-ignore lint/suspicious/noArrayIndexKey: el orden de las series es fijo
						key={si}
						data-series={si}
						points={polygon((i) => reach(tween.data[si * n + i] ?? 0))}
						fill={colors[si]}
						fillOpacity={highlight === si ? 0.22 : 0.08}
						stroke={colors[si]}
						strokeWidth={2}
						strokeLinejoin="round"
						opacity={(tween.shown[si] ?? 1) * fade(si)}
					/>
				))}
				{active === null
					? null
					: visible.map((si) => {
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
				{/* La escala, lo último: ningún polígono la tapa */}
				{marks.map((v) =>
					v <= top * 1.001 ? (
						<text
							key={v}
							data-scale=""
							x={cx0 + 5}
							y={CY - reach(v) + 4}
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
			{active !== null ? (
				<ChartTip
					title={axes[active] ?? ""}
					rows={visible.map((si) => ({
						color: colors[si] ?? "",
						value: fmt(at(si, active)),
						name: series[si]?.name,
					}))}
					x={point(active, radius)[0]}
					y={Math.min(Math.max(0, point(active, radius)[1] + 16), H - 40 - 22 * visible.length)}
					width={width}
				/>
			) : null}
		</>
	);

	const side = legend === undefined ? (series.length > 1 ? "bottom" : false) : legend;
	return (
		<figure
			className={cx(
				"m-0 flex gap-4 font-body",
				side === "right" ? "flex-row items-start" : "flex-col items-center",
				className,
			)}
		>
			{live ? (
				<div
					ref={plotRef}
					role="application"
					aria-label={name}
					// biome-ignore lint/a11y/noNoninteractiveTabindex: es un control: se recorre con las flechas
					tabIndex={0}
					className="relative w-full min-w-0 max-w-[392px] flex-[1_1_auto] rounded-md outline-none focus-visible:shadow-focus-ring"
					style={{ height: H }}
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
				<div
					ref={plotRef}
					className="relative w-full min-w-0 max-w-[392px] flex-[1_1_auto]"
					style={{ height: H }}
				>
					{drawing}
				</div>
			)}
			{side ? (
				<ChartLegend
					vertical={side === "right"}
					series={series.map((s, i) => ({ name: live ? names[i] : s.name, color: colors[i] }))}
					aria-label={live ? m.chart.seriesGroup : undefined}
					onToggle={
						live
							? (si) => {
									if (hidden.includes(si)) setHidden(hidden.filter((h) => h !== si));
									else if (visible.length > 1) setHidden([...hidden, si]);
								}
							: undefined
					}
					hidden={hidden}
					onHighlight={setHighlight}
					className={cx(
						side === "bottom" ? "justify-center" : "flex-none",
						interactive && "gap-0 [&>li]:min-h-9 [&>li]:px-2 pointer-coarse:[&>li]:min-h-11",
					)}
				/>
			) : null}
			{live ? (
				<span className="sr-only" aria-live="polite">
					{active === null
						? ""
						: `${axes[active]}: ${visible.map((si) => `${names[si]} ${fmt(at(si, active))}`).join(", ")}`}
				</span>
			) : null}
			<ChartTable
				caption={name}
				columns={[labels?.axis ?? m.chart.axis, ...names]}
				rows={axes.map((label, i) => ({ label, values: series.map((_, si) => fmt(at(si, i))) }))}
			/>
		</figure>
	);
}
