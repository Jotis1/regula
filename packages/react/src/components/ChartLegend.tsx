import { seriesColor } from "../internal/chart.js";
import { cx } from "../internal/cx.js";

export interface ChartLegendProps {
	/** Series en el orden de la gráfica: sin `color`, el de su posición en la paleta. */
	series: { name?: string; color?: string }[];
	/** En columna en lugar de en fila. */
	vertical?: boolean;
	/** Al pulsar un nombre, con su posición. Con ella, cada nombre es un botón que muestra u oculta su serie. */
	onToggle?: (index: number) => void;
	/** Posiciones de las series ocultas, con `onToggle`. */
	hidden?: number[];
	/** Al pasar por un nombre o darle el foco, con su posición; `null` al salir. Con `onToggle`. */
	onHighlight?: (index: number | null) => void;
	/** Nombre de la lista para lectores de pantalla. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Leyenda de series con un punto de color y el nombre. Con `onToggle`, también las muestra y las oculta. */
export function ChartLegend({
	series,
	vertical,
	onToggle,
	hidden = [],
	onHighlight,
	className,
	...rest
}: ChartLegendProps) {
	return (
		<ul
			aria-label={rest["aria-label"]}
			className={cx(
				"m-0 flex list-none gap-x-3 gap-y-1 p-0 font-body",
				vertical ? "flex-col" : "flex-wrap",
				className,
			)}
		>
			{series.map((s, i) => {
				const off = hidden.includes(i);
				const color = seriesColor(i, s.color);
				const content = (
					<>
						<span
							aria-hidden="true"
							className="size-2 shrink-0 rounded-full"
							style={
								off
									? { boxShadow: "inset 0 0 0 2px var(--fg-quaternary)" }
									: { backgroundColor: color }
							}
						/>
						{s.name}
					</>
				);
				return (
					// biome-ignore lint/suspicious/noArrayIndexKey: el orden de las series es fijo y los nombres pueden faltar
					<li key={i} className="relative inline-flex items-center gap-2 text-sm text-tertiary">
						{onToggle ? (
							<button
								type="button"
								aria-pressed={!off}
								onClick={() => onToggle(i)}
								onPointerEnter={(e) => e.pointerType === "mouse" && onHighlight?.(i)}
								onPointerLeave={() => onHighlight?.(null)}
								onFocus={(e) => e.currentTarget.matches(":focus-visible") && onHighlight?.(i)}
								onBlur={() => onHighlight?.(null)}
								className={cx(
									// La zona pulsable es la fila entera, no solo el texto
									"inline-flex cursor-pointer items-center gap-2 rounded-sm text-left outline-none after:absolute after:inset-0 after:rounded-md hover:text-primary focus-visible:after:shadow-focus-ring",
									off && "line-through",
								)}
							>
								{content}
							</button>
						) : (
							content
						)}
					</li>
				);
			})}
		</ul>
	);
}
