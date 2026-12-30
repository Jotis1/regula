"use client";

import { type ReactNode, useState } from "react";
import {
	type ChartFormat,
	chartFormatter,
	chartPercent,
	decimals,
	numberAt,
	ownColor,
	seriesColor,
} from "../internal/chart.js";
import { FitText, RoundChart, type RoundPart } from "../internal/round-chart.js";
import { useControllable } from "../internal/use-controllable.js";
import { useTween } from "../internal/use-tween.js";
import { useMessages } from "./RegulaMessages.js";

/** A slice of the pie. */
export interface PieChartSlice {
	/** The name of the slice, shown in the legend. */
	name: string;
	/** The size of the slice. The chart works out the percentage. */
	value: number;
	/** Without `color`, the series palette in order. */
	color?: string;
}

export interface PieChartProps {
	/**
	 * The slices, in order. With more than six, the five largest are shown and the rest go together in "Otros", which
	 * opens when pressed. It does not happen when all the rest have their own `color`.
	 */
	data: PieChartSlice[];
	/** Side in px. In a narrower place it shrinks. @default 200 */
	size?: number;
	/**
	 * Hole of the donut, from 0 (a pie) to 0.9. From 0.5 up, the figures of the slice being looked at fit inside it;
	 * with less, they show in a bubble.
	 * @default 0.6
	 */
	hole?: number;
	/** Text in the hole when no slice is being looked at, such as the total. */
	center?: ReactNode;
	/** What is shown without data, instead of "Sin datos". */
	empty?: ReactNode;
	/** How the values are written: options of `Intl.NumberFormat` (from the server or in an island) or a function. */
	format?: ChartFormat;
	/**
	 * List on the right with the name, the value and the percentage of each slice: colour alone is not enough.
	 * @default true
	 */
	legend?: boolean;
	/** Position of the pinned slice, if the parent holds it; `null`, none. */
	selected?: number | null;
	/** Slice pinned at the start. */
	defaultSelected?: number | null;
	/** Called when a slice is pinned or released, with its position or `null`. */
	onSelect?: (selected: number | null) => void;
	/**
	 * With `false` it is only a drawing: it cannot be explored or selected, and nothing takes the focus. For mockups
	 * and paper.
	 * @default true
	 */
	interactive?: boolean;
	/** What the chart tells, for screen readers. @default "Gráfica circular" */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const TURN = 2 * Math.PI;
/** Space on each side of a slice, in radians. */
const GAP = 0.01;
/** The sixth colour, for «Otros» or for the smallest of six. */
const GREY = "var(--utility-neutral-500)";
/** The five colours of the palette and the grey. */
const MOST = 6;

/** What is seen each time that «Otros» is opened: the slices with a colour, and the ones that go together. */
interface Level {
	/** The slices with their own place in the ring, by their position in `data`. */
	kept: number[];
	/** The ones that go together in «Otros»; empty when all fit. */
	rest: number[];
}

function levelsOf(data: PieChartSlice[], sizes: number[]): Level[] {
	const levels: Level[] = [];
	let pool = data.map((_, i) => i);
	for (;;) {
		const largest = [...pool]
			.sort((a, b) => (sizes[b] ?? 0) - (sizes[a] ?? 0) || a - b)
			.slice(0, pool.length > MOST ? MOST - 1 : MOST);
		const rest = pool.filter((i) => !largest.includes(i));
		if (rest.every((i) => ownColor(data[i]?.color))) {
			levels.push({ kept: pool, rest: [] });
			return levels;
		}
		levels.push({ kept: pool.filter((i) => largest.includes(i)), rest });
		pool = rest;
	}
}

/** The colour of each slice of a level: its own, or one of the palette that no other has. */
function colorsOf(data: PieChartSlice[], sizes: number[], kept: number[]): string[] {
	const color = (i: number) => data[i]?.color;
	if (kept.length < MOST) return kept.map((i, k) => seriesColor(k, color(i)));
	const plain = kept.filter((i) => !ownColor(color(i)));
	const grey =
		plain.length < MOST
			? undefined
			: plain.reduce((a, b) => ((sizes[b] ?? 0) <= (sizes[a] ?? 0) ? b : a));
	const palette = plain.filter((i) => i !== grey);
	return kept.map((i) => (i === grey ? GREY : seriesColor(palette.indexOf(i), color(i))));
}

/** Gráfica circular o de dónut para el reparto de un total. Cada porción se mira al pasar y se fija al pulsar. */
export function PieChart({
	data,
	size = 200,
	hole = 0.6,
	center,
	empty,
	format,
	legend = true,
	selected,
	defaultSelected = null,
	onSelect,
	interactive = true,
	className,
	...rest
}: PieChartProps) {
	const m = useMessages();
	const [chosen, setChosen] = useControllable(selected, defaultSelected, onSelect);
	const fmt = chartFormatter(format, m.locale);
	const goal = data.map((d) => Math.max(0, numberAt([d.value], 0)));
	const isEmpty = !goal.some((v) => v > 0);

	const levels = levelsOf(data, goal);
	const levelAt: number[] = [];
	const colorAt: string[] = [];
	levels.forEach(({ kept }, l) => {
		const colors = colorsOf(data, goal, kept);
		kept.forEach((i, k) => {
			levelAt[i] = l;
			colorAt[i] = colors[k] ?? GREY;
		});
	});
	// What the app selects is always in view: inside «Otros», the chart comes open
	const home = chosen === null ? undefined : levelAt[chosen];
	const [opened, setOpened] = useState(home ?? 0);
	const [seen, setSeen] = useState(chosen);
	if (chosen !== seen) {
		setSeen(chosen);
		if (home !== undefined) setOpened(home);
	}
	const depth = interactive ? Math.min(opened, levels.length - 1) : 0;
	const { kept, rest: grouped } = levels[depth] as Level;

	const { values, on, apart } = useTween({
		values: goal,
		// Opening moves these two: how much of each slice is in view, and how much it is on its own
		on: goal.map((_, i) => ((levelAt[i] ?? 0) >= depth ? 1 : 0)),
		apart: goal.map((_, i) => ((levelAt[i] ?? 0) <= depth ? 1 : 0)),
	});
	const total = values.reduce((sum, v) => sum + v, 0);
	const r = size / 2;
	const inner = r * hole;
	/** How wide the centre is, as a fraction of the side. Without a hole, the text goes on the slices. */
	const room = hole ? hole * 0.85 : 1;
	// Mientras se anima, los números no enseñan más decimales que los datos
	const precision = Math.min(6, Math.max(0, ...goal.map(decimals)));
	const share = (v: number) => (total ? v / total : 0);

	/** The part of the list where a slice is, or -1 if it is not in view. */
	const partOf = (i: number) => ((levelAt[i] ?? 0) > depth ? kept.length : kept.indexOf(i));
	// The arcs to draw, one after another. The slices of a closed «Otros» are a single one
	const arcs: { i: number; start: number; step: number; apart: number }[] = [];
	const order = levels.flatMap((l) => l.kept);
	const weight = (i: number) => (values[i] ?? 0) * (on[i] ?? 1);
	const all = order.reduce((sum, i) => sum + weight(i), 0) || 1;
	let turned = 0;
	for (const i of order) {
		const step = (TURN * weight(i)) / all;
		const own = apart[i] ?? 1;
		const last = arcs[arcs.length - 1];
		if (last && own < 0.001 && last.apart < 0.001) last.step += step;
		else arcs.push({ i, start: turned, step, apart: own });
		turned += step;
	}
	const written = (v: number) => fmt(Number(v.toFixed(precision)));
	const parts: RoundPart[] = kept.map((i) => ({
		name: data[i]?.name ?? "",
		color: colorAt[i] ?? GREY,
		value: written(values[i] ?? 0),
		percent: chartPercent(share(values[i] ?? 0), m.locale),
	}));
	if (grouped.length) {
		const sum = levels
			.slice(depth + 1)
			.flatMap((l) => l.kept)
			.reduce((s, i) => s + (values[i] ?? 0), 0);
		parts.push({
			name: m.chart.others,
			color: GREY,
			value: written(sum),
			percent: chartPercent(share(sum), m.locale),
			opens: true,
		});
	}

	const point = (radius: number, angle: number) =>
		`${r + radius * Math.sin(angle)} ${r - radius * Math.cos(angle)}`;
	const slice = (a: number, b: number, outer: number) => {
		const large = b - a > Math.PI ? 1 : 0;
		const edge = `M${point(outer, a)}A${outer} ${outer} 0 ${large} 1 ${point(outer, b)}`;
		return inner
			? `${edge}L${point(inner, b)}A${inner} ${inner} 0 ${large} 0 ${point(inner, a)}Z`
			: `${edge}L${r} ${r}Z`;
	};

	return (
		<RoundChart
			name={rest["aria-label"] ?? m.chart.pie}
			size={size}
			parts={parts}
			columns={[]}
			rows={data.map((d, i) => ({ label: d.name, value: fmt(goal[i] ?? 0) }))}
			listRows={
				levels.length > 1
					? Math.max(...levels.map((l, k) => l.kept.length + (l.rest.length ? 1 : 0) + (k ? 1 : 0)))
					: undefined
			}
			legend={legend ? "right" : false}
			interactive={interactive}
			selected={chosen === null || levelAt[chosen] === undefined ? null : partOf(chosen)}
			onSelect={(part) => setChosen(part === null ? null : (kept[part] ?? null))}
			onOpen={() => setOpened(depth + 1)}
			onBack={depth ? () => setOpened(depth - 1) : undefined}
			empty={isEmpty ? (empty ?? m.chart.noData) : undefined}
			partAt={(x, y) => {
				const distance = Math.hypot(x, y);
				if (distance < inner || distance > r * 1.04) return -1;
				const angle = (Math.atan2(x, -y) + TURN) % TURN;
				const arc = arcs.find((a) => angle >= a.start && angle < a.start + a.step);
				return arc ? partOf(arc.i) : -1;
			}}
			tipAt={
				hole >= 0.5
					? undefined
					: (part) => {
							const own = arcs.filter((a) => partOf(a.i) === part);
							const step = own.reduce((sum, a) => sum + a.step, 0);
							const angle = (own[0]?.start ?? 0) + step / 2;
							return { x: r + r * 0.6 * Math.sin(angle), y: r - r * 0.6 * Math.cos(angle) };
						}
			}
			center={
				center ? (
					<FitText base={0.12} room={room} className="font-display font-semibold text-primary">
						{center}
					</FitText>
				) : null
			}
			detail={(p) => (
				<span
					className="flex flex-col items-center text-tertiary"
					style={{ maxWidth: `${room * 100}cqw` }}
				>
					<span className="line-clamp-2 text-xs wrap-anywhere">{p.name}</span>
					<FitText
						base={0.12}
						room={room}
						className="font-display leading-[1.2] font-semibold text-primary tabular-nums"
					>
						{p.value ?? p.percent}
					</FitText>
					<span className="text-xs tabular-nums">{p.percent}</span>
				</span>
			)}
			className={className}
		>
			{(active) =>
				isEmpty ? (
					<circle
						data-empty=""
						cx={r}
						cy={r}
						r={(r + inner) / 2}
						fill="none"
						stroke="var(--border-secondary)"
						strokeWidth={r - inner}
					/>
				) : (
					arcs.map((arc, k) => {
						if (!arc.step) return null;
						const color =
							arc.apart > 0.999
								? colorAt[arc.i]
								: arc.apart < 0.001
									? GREY
									: `color-mix(in srgb, ${colorAt[arc.i]} ${Math.round(arc.apart * 100)}%, ${GREY})`;
						const looked = active !== null && partOf(arc.i) === active;
						const shared = {
							className:
								"transition-[opacity,transform] duration-260 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none",
							opacity: active === null || looked ? 1 : 0.3,
							style: {
								transform: looked ? "scale(1.04)" : undefined,
								transformOrigin: `${r}px ${r}px`,
							},
						};
						// Un arco no puede dar la vuelta entera: una sola porción es un anillo
						if (arc.step >= TURN - 1e-6)
							return (
								<circle
									key={arc.i}
									cx={r}
									cy={r}
									r={(r + inner) / 2}
									fill="none"
									stroke={color}
									strokeWidth={r - inner}
									{...shared}
								/>
							);
						// Between two slices that are coming apart, the space grows with them
						const between = (other?: (typeof arcs)[number]) =>
							other && other.apart < 1 && arc.apart < 1
								? GAP * Math.max(other.apart, arc.apart)
								: GAP;
						// En las diminutas, el hueco se queda en la mitad de su ancho
						const before = Math.min(between(arcs[k - 1]), arc.step / 4);
						const after = Math.min(between(arcs[k + 1]), arc.step / 4);
						return (
							<path
								key={arc.i}
								d={slice(arc.start + before, arc.start + arc.step - after, r)}
								fill={color}
								{...shared}
							/>
						);
					})
				)
			}
		</RoundChart>
	);
}
