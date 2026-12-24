"use client";

import type { ReactNode } from "react";
import { type ChartFormat, chartFormatter, chartPercent, numberAt, seriesColor } from "../internal/chart.js";
import { cx } from "../internal/cx.js";
import { RoundChart } from "../internal/round-chart.js";
import { useControllable } from "../internal/use-controllable.js";
import { useTween } from "../internal/use-tween.js";
import { useMessages } from "./RegulaMessages.js";

export type ActivityGaugeSize = "xs" | "sm" | "md" | "lg";

export interface ActivityGaugeRing {
	/** Nombre en la leyenda, en el centro al mirar el anillo y en la tabla para lectores. */
	name: string;
	/** How much of the ring is filled, up to `max`. */
	value: number;
	/** El total del anillo. @default 100 */
	max?: number;
	/** Color propio (cualquier color CSS). Por defecto, la paleta de series en orden, de fuera adentro. */
	color?: string;
}

export interface ActivityGaugeProps {
	/** Hasta tres anillos, de fuera adentro. */
	data: ActivityGaugeRing[];
	/**
	 * Lado: `xs` 160 - `sm` 200 - `md` 240 - `lg` 280.
	 * @default "md"
	 */
	size?: ActivityGaugeSize;
	/** Texto pequeño del centro: «Usuarios activos». */
	label?: ReactNode;
	/** Cifra del centro: «1.000». */
	value?: ReactNode;
	/**
	 * Lista con el valor de cada anillo: `"bottom"` debajo, `"right"` a la derecha, `false` ninguna.
	 * @default false
	 */
	legend?: false | "bottom" | "right";
	/**
	 * Cómo se escribe el valor de cada anillo: opciones de `Intl.NumberFormat` (desde el servidor o en una isla) o una
	 * función. Por defecto, solo el porcentaje: «72 %».
	 */
	format?: ((value: number, max: number) => string) | Intl.NumberFormatOptions;
	/** Posición del anillo fijo, si la lleva el padre; `null`, ninguno. */
	selected?: number | null;
	/** Anillo fijo al empezar. */
	defaultSelected?: number | null;
	/** Al fijar un anillo o soltarlo, con su posición o `null`. */
	onSelect?: (selected: number | null) => void;
	/**
	 * Con `false` es solo un dibujo: no se recorre, no se selecciona y nada recibe el foco. Para maquetas y papel.
	 * @default true
	 */
	interactive?: boolean;
	/** Qué cuenta la gráfica, para lectores de pantalla. @default "Gráfica de actividad" */
	"aria-label"?: string;
	/** Cabeceras de la tabla de valores para lectores de pantalla, para sustituirlas. */
	labels?: { series?: string; value?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Lado, radios de los tres anillos (en su eje) y grosor, de las cuatro medidas del Figma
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
const VALUE: Record<ActivityGaugeSize, string> = {
	xs: "text-xl",
	sm: "font-display text-display-xs",
	md: "font-display text-display-sm",
	lg: "font-display text-display-md tracking-[-0.02em]",
};

/**
 * Anillos de actividad (Figma `Activity gauge`, `1078:155`): hasta tres anillos concéntricos con su avance y una cifra
 * en el centro, que pasa a ser la del anillo que se mira. Lleva sus valores en una tabla para lectores.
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
	const text = (small: ReactNode, big: ReactNode) => (
		<>
			{small ? <span className={cx("font-medium text-tertiary", LABEL[size])}>{small}</span> : null}
			{big ? <span className={cx("font-semibold text-primary", VALUE[size])}>{big}</span> : null}
		</>
	);
	return (
		<RoundChart
			name={rest["aria-label"] ?? m.chart.activity}
			size={box}
			parts={parts}
			columns={[labels?.series ?? m.chart.series, labels?.value ?? m.chart.value]}
			cells={parts.map((p) => p.value ?? p.percent)}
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
							// biome-ignore lint/suspicious/noArrayIndexKey: un anillo por posición, de fuera adentro
							key={i}
							data-ring={i}
							fill="none"
							stroke={color}
							strokeWidth={active === i ? w + 2 : w}
							opacity={active === null || active === i ? 1 : 0.3}
						>
							{/* La pista, del mismo color: se sabe de qué anillo es aunque esté vacío */}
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
