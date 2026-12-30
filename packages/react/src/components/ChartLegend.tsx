import { seriesColor } from "../internal/chart.js";
import { cx } from "../internal/cx.js";

export interface ChartLegendProps {
	/** Series in the order of the chart: without `color`, the one of its position in the palette. */
	series: { name?: string; color?: string }[];
	/** In a column instead of in a row. */
	vertical?: boolean;
	/**
	 * Called when a name is pressed, with its position. With it, each name is a button that shows or hides its series.
	 */
	onToggle?: (index: number) => void;
	/** Positions of the hidden series, with `onToggle`. */
	hidden?: number[];
	/** Called when a name is hovered or focused, with its position; `null` on leaving. With `onToggle`. */
	onHighlight?: (index: number | null) => void;
	/** Name of the list for screen readers. */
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
