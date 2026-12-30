"use client";

import type { ReactNode } from "react";
import {
	type ChartFormat,
	chartFormatter,
	chartPercent,
	numberAt,
	seriesColor,
	warnExtra,
} from "../internal/chart.js";
import { cx } from "../internal/cx.js";
import { FitText, RoundChart } from "../internal/round-chart.js";
import { useControllable } from "../internal/use-controllable.js";
import { useTween } from "../internal/use-tween.js";
import { useMessages } from "./RegulaMessages.js";

export type ActivityGaugeSize = "xs" | "sm" | "md" | "lg";

/** A ring of the gauge. */
export interface ActivityGaugeRing {
	/** Name in the legend, in the centre when looking at the ring and in the table for screen readers. */
	name: string;
	/** How much of the ring is filled, up to `max`. */
	value: number;
	/** The total of the ring. @default 100 */
	max?: number;
	/** Its own colour (any CSS colour). By default, the series palette in order, from the outside in. */
	color?: string;
}

export interface ActivityGaugeProps {
	/** Up to three rings, from the outside in. */
	data: ActivityGaugeRing[];
	/**
	 * Side: `xs` 160 - `sm` 200 - `md` 240 - `lg` 280. In a narrower place it shrinks.
	 * @default "md"
	 */
	size?: ActivityGaugeSize;
	/** Small text in the centre: "Active users". */
	label?: ReactNode;
	/** Figure in the centre: "1,000". */
	value?: ReactNode;
	/**
	 * List with the value of each ring: `"bottom"` below, `"right"` on the right, `false` none.
	 * @default false
	 */
	legend?: false | "bottom" | "right";
	/**
	 * How the value of each ring is written: `Intl.NumberFormat` options (from the server or in an island) or a
	 * function. By default, only the percentage: "72 %".
	 */
	format?: ((value: number, max: number) => string) | Intl.NumberFormatOptions;
	/** Position of the pinned ring, if the parent holds it; `null`, none. */
	selected?: number | null;
	/** Ring pinned at the start. */
	defaultSelected?: number | null;
	/** Called when a ring is pinned or released, with its position or `null`. */
	onSelect?: (selected: number | null) => void;
	/**
	 * With `false` it is only a drawing: it cannot be explored or selected, and nothing takes the focus. For mockups
	 * and paper.
	 * @default true
	 */
	interactive?: boolean;
	/** What the chart tells, for screen readers. @default "Gráfica de actividad" */
	"aria-label"?: string;
	/** Headers of the table of values for screen readers, to replace them. */
	labels?: { series?: string; value?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Side, radii of the three rings (on their axis) and thickness, of the four sizes of the Figma
const GEO: Record<ActivityGaugeSize, { box: number; r: number[]; w: number }> = {
	xs: { box: 160, r: [76, 64, 52], w: 8 },
	sm: { box: 200, r: [94, 78, 62], w: 12 },
	md: { box: 240, r: [112, 92, 72], w: 16 },
	lg: { box: 280, r: [131, 107, 83], w: 18 },
};
const LABEL: Record<ActivityGaugeSize, string> = {
	xs: "text-xs",
	sm: "text-xs",
	md: "text-sm",
	lg: "text-sm",
};
const VALUE: Record<ActivityGaugeSize, { className: string; px: number }> = {
	xs: { className: "text-xl", px: 20 },
	sm: { className: "font-display text-display-xs", px: 24 },
	md: { className: "font-display text-display-sm", px: 30 },
	lg: { className: "font-display text-display-md tracking-[-0.02em]", px: 36 },
};

/**
 * Activity rings (Figma `Activity gauge`, `1078:155`): up to three concentric rings with their progress and a figure in
 * the centre, which becomes that of the ring being looked at. It carries its values in a table for screen readers.
 */
export function ActivityGauge({
	data,
	size = "md",
	label,
	value,
	legend = false,
	format,
	labels,
	selected,
	defaultSelected = null,
	onSelect,
	interactive = true,
	className,
	...rest
}: ActivityGaugeProps) {
	const m = useMessages();
	const [chosen, setChosen] = useControllable(selected, defaultSelected, onSelect);
	const { box, r: radii, w } = GEO[size];
	const c = box / 2;
	const rings = data.slice(0, 3);
	warnExtra("ActivityGauge", data.length > 3, "it draws three rings: the others are not seen.");
	const ratio = (ring: ActivityGaugeRing) => numberAt([ring.value], 0) / (ring.max || 100);
	const { fill } = useTween({ fill: rings.map((ring) => Math.max(0, Math.min(1, ratio(ring)))) });
	const write =
		format === undefined || format === null
			? null
			: typeof format === "function"
				? format
				: chartFormatter(format as ChartFormat, m.locale);
	const parts = rings.map((ring, i) => ({
		name: ring.name,
		color: seriesColor(i, ring.color),
		value: write?.(numberAt([ring.value], 0), ring.max ?? 100),
		percent: chartPercent(ratio(ring), m.locale),
	}));
	// How wide the hole inside the last ring is, as a fraction of the side
	const room = (0.85 * (2 * (radii[Math.max(0, rings.length - 1)] ?? c) - w)) / box;
	const text = (small: ReactNode, big: ReactNode) => (
		<>
			{small ? (
				<span
					className={cx("line-clamp-2 font-medium text-tertiary wrap-anywhere", LABEL[size])}
					style={{ maxWidth: `${room * 100}cqw` }}
				>
					{small}
				</span>
			) : null}
			{big ? (
				<FitText
					base={VALUE[size].px / box}
					room={room}
					className={cx("font-semibold text-primary", VALUE[size].className)}
				>
					{big}
				</FitText>
			) : null}
		</>
	);
	return (
		<RoundChart
			name={rest["aria-label"] ?? m.chart.activity}
			size={box}
			parts={parts}
			columns={[labels?.series ?? m.chart.series, labels?.value ?? m.chart.value]}
			rows={parts.map((p) => ({ label: p.name, value: p.value ?? p.percent }))}
			legend={legend}
			interactive={interactive}
			selected={chosen}
			onSelect={setChosen}
			partAt={(x, y) => {
				const distance = Math.hypot(x, y);
				return radii.slice(0, rings.length).findIndex((r) => Math.abs(distance - r) <= w / 2 + 2);
			}}
			center={text(label, value)}
			detail={(p) => text(p.name, p.value ?? p.percent)}
			className={className}
		>
			{(active) =>
				rings.map((ring, i) => {
					const r = radii[i] ?? 0;
					const length = 2 * Math.PI * r;
					const part = fill[i] ?? 0;
					const color = seriesColor(i, ring.color);
					return (
						<g
							// biome-ignore lint/suspicious/noArrayIndexKey: one ring per position, from the outside in
							key={i}
							data-ring={i}
							className="transition-[opacity,stroke-width] duration-260 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
							fill="none"
							stroke={color}
							strokeWidth={active === i ? w + 2 : w}
							opacity={active === null || active === i ? 1 : 0.3}
						>
							{/* The track, in the same colour: you know which ring it belongs to even when it is empty */}
							<circle cx={c} cy={c} r={r} opacity={0.14} />
							{part > 0 ? (
								<circle
									cx={c}
									cy={c}
									r={r}
									strokeLinecap="round"
									strokeDasharray={`${(part * length).toFixed(2)} ${length.toFixed(2)}`}
									transform={`rotate(-90 ${c} ${c})`}
								/>
							) : null}
						</g>
					);
				})
			}
		</RoundChart>
	);
}
