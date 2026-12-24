"use client";

import type { ReactNode } from "react";
import { type ChartFormat, chartFormatter, chartPercent, numberAt, seriesColor } from "../internal/chart.js";
import { RoundChart } from "../internal/round-chart.js";
import { useControllable } from "../internal/use-controllable.js";
import { useTween } from "../internal/use-tween.js";
import { useMessages } from "./RegulaMessages.js";

export interface PieChartSlice {
	/** The name of the slice, shown in the legend. */
	name: string;
	/** The size of the slice. The chart works out the percentage. */
	value: number;
	/** Sin `color`, la paleta de series en orden. */
	color?: string;
}

export interface PieChartProps {
	/** Cinco porciones como mucho: agrupa el resto en "Otros". */
	data: PieChartSlice[];
	/** Lado en px. @default 200 */
	size?: number;
	/**
	 * Hueco del dónut, de 0 (tarta) a 0,9. Desde 0,5 cabe en él el dato de la porción que se mira; con menos, sale en una
	 * burbuja.
	 * @default 0.6
	 */
	hole?: number;
	/** Texto en el hueco cuando no se mira ninguna porción, como el total. */
	center?: ReactNode;
	/** Cómo se escriben los valores: opciones de `Intl.NumberFormat` (desde el servidor o en una isla) o una función. */
	format?: ChartFormat;
	/**
	 * Lista a la derecha con el nombre, el valor y el porcentaje de cada porción: el color solo no basta.
	 * @default true
	 */
	legend?: boolean;
	/** Posición de la porción fija, si la lleva el padre; `null`, ninguna. */
	selected?: number | null;
	/** Porción fija al empezar. */
	defaultSelected?: number | null;
	/** Al fijar una porción o soltarla, con su posición o `null`. */
	onSelect?: (selected: number | null) => void;
	/**
	 * Con `false` es solo un dibujo: no se recorre, no se selecciona y nada recibe el foco. Para maquetas y papel.
	 * @default true
	 */
	interactive?: boolean;
	/** Qué cuenta la gráfica, para lectores de pantalla. @default "Gráfica circular" */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const TURN = 2 * Math.PI;
const decimals = (v: number) => String(v).split(".")[1]?.length ?? 0;

/** Gráfica circular o de dónut para el reparto de un total. Cada porción se mira al pasar y se fija al pulsar. */
export function PieChart({
	data,
	size = 200,
	hole = 0.6,
	center,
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
	const { values } = useTween({ values: goal });
	const total = values.reduce((sum, v) => sum + v, 0);
	const r = size / 2;
	const inner = r * hole;
	// Mientras se anima, los números no enseñan más decimales que los datos
	const precision = Math.min(6, Math.max(0, ...goal.map(decimals)));
	const share = (v: number) => (total ? v / total : 0);

	const starts: number[] = [];
	values.reduce((sum, v) => {
		starts.push(sum);
		return sum + TURN * share(v);
	}, 0);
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
			parts={data.map((d, i) => ({
				name: d.name,
				color: seriesColor(i, d.color),
				value: fmt(Number((values[i] ?? 0).toFixed(precision))),
				percent: chartPercent(share(values[i] ?? 0), m.locale),
			}))}
			columns={[]}
			cells={goal.map(fmt)}
			legend={legend ? "right" : false}
			interactive={interactive}
			selected={chosen}
			onSelect={setChosen}
			partAt={(x, y) => {
				const distance = Math.hypot(x, y);
				if (distance < inner || distance > r * 1.04) return -1;
				const angle = (Math.atan2(x, -y) + TURN) % TURN;
				return values.findIndex((v, i) => {
					const start = starts[i] ?? 0;
					return v > 0 && angle >= start && angle < start + TURN * share(v);
				});
			}}
			tipAt={
				hole >= 0.5
					? undefined
					: (i) => {
							const angle = (starts[i] ?? 0) + Math.PI * share(values[i] ?? 0);
							return { x: r + r * 0.6 * Math.sin(angle), y: r - r * 0.6 * Math.cos(angle) };
						}
			}
			center={
				center ? (
					<span
						className="font-display font-semibold text-primary"
						style={{ fontSize: size * 0.12 }}
					>
						{center}
					</span>
				) : null
			}
			detail={(p) => (
				<span className="flex flex-col text-tertiary" style={{ maxWidth: inner * 1.7 }}>
					<span className="truncate text-xs">{p.name}</span>
					<span
						className="truncate font-display font-semibold text-primary"
						style={{ fontSize: size * 0.12, lineHeight: 1.2 }}
					>
						{p.value}
					</span>
					<span className="text-xs">{p.percent}</span>
				</span>
			)}
			className={className}
		>
			{(active) =>
				data.map((d, i) => {
					const v = values[i] ?? 0;
					if (!v) return null;
					const step = TURN * share(v);
					const color = seriesColor(i, d.color);
					const opacity = active === null || active === i ? 1 : 0.3;
					// Un arco no puede dar la vuelta entera: una sola porción es un anillo
					if (step >= TURN - 1e-6)
						return (
							<circle
								// biome-ignore lint/suspicious/noArrayIndexKey: los nombres pueden repetirse; el orden es fijo
								key={i}
								cx={r}
								cy={r}
								r={(r + inner) / 2}
								fill="none"
								stroke={color}
								strokeWidth={r - inner}
								opacity={opacity}
							/>
						);
					// Un hueco de 0,02 rad entre porciones, que en las diminutas se queda en la mitad de su ancho
					const gap = Math.min(0.01, step / 4);
					const start = starts[i] ?? 0;
					return (
						<path
							// biome-ignore lint/suspicious/noArrayIndexKey: los nombres pueden repetirse; el orden es fijo
							key={i}
							d={slice(start + gap, start + step - gap, active === i ? r * 1.04 : r)}
							fill={color}
							opacity={opacity}
						/>
					);
				})
			}
		</RoundChart>
	);
}
