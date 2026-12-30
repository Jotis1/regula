import type { ReactNode } from "react";
import { type ChartMarkerVariant, MarkerBubble, MarkerLine } from "../internal/chart-marker.js";
import { cx } from "../internal/cx.js";

export type { ChartMarkerAt, ChartMarkerVariant } from "../internal/chart-marker.js";

export interface ChartMarkerProps {
	/** Value of the bubble: "1,218". */
	value: ReactNode;
	/** Second line of the bubble (the date); `minimal` does not have it. */
	label?: ReactNode;
	/**
	 * How the line, the dot and the bubble look.
	 * - `line`: a hollow dot over a line that fades down.
	 * - `dash`: a filled dot over a dotted line that fades down.
	 * - `minimal`: a plain line with no dot, and only the value in the bubble.
	 * @default "line"
	 */
	variant?: ChartMarkerVariant;
	/** Height of the line in px. @default 200 */
	height?: number;
	/** Colour of the line and the dot. @default "var(--utility-brand-600)" */
	color?: string;
	/**
	 * With the bubble on top.
	 * @default true
	 */
	tooltip?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Chart marker (Figma `Chart marker`, `8100:193259`): a vertical line with its dot and the bubble with the value. On
 * its own, for custom charts; in `LineChart` and `BarChart`, with their `marker` prop. It is decorative: the value also
 * goes in the bubble, which is read as text.
 */
export function ChartMarker({
	value,
	label,
	variant = "line",
	height = 200,
	color = "var(--utility-brand-600)",
	tooltip = true,
	className,
}: ChartMarkerProps) {
	return (
		<span className={cx("relative inline-flex w-3 shrink-0 flex-col items-center font-body", className)}>
			{tooltip ? (
				<MarkerBubble
					value={value}
					label={label}
					type={variant}
					className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2"
				/>
			) : null}
			<svg
				width="12"
				height={height}
				viewBox={`0 0 12 ${height}`}
				aria-hidden="true"
				className="overflow-visible"
			>
				<MarkerLine
					x={6}
					top={variant === "minimal" ? 0 : 6}
					bottom={height}
					type={variant}
					color={color}
				/>
			</svg>
		</span>
	);
}
