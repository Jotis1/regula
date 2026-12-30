// Pieces of the chart marker (Figma `Chart marker`, `8100:193259`): the line with its dot, in SVG, and the bubble with
// the value. `ChartMarker` (on its own) and the `marker` prop of `LineChart` and `BarChart` use them.
import { type CSSProperties, type ReactNode, useId } from "react";
import { BUBBLE } from "./bubble.js";
import { cx } from "./cx.js";

export type ChartMarkerVariant = "line" | "dash" | "minimal";

/**
 * The vertical line from `top` to `bottom` at `x`, with the dot at the top (except in `minimal`). It goes inside an
 * `<svg>`.
 */
export function MarkerLine({
	x,
	top,
	bottom,
	type,
	color,
}: {
	x: number;
	top: number;
	bottom: number;
	type: ChartMarkerVariant;
	color: string;
}) {
	const id = useId();
	// `line` and `dash` fade downwards, like the Figma; `minimal` is a plain line
	const stroke = type === "minimal" ? color : `url(#${id})`;
	return (
		<g pointerEvents="none">
			{type === "minimal" ? null : (
				<defs>
					<linearGradient id={id} x1="0" y1={top} x2="0" y2={bottom} gradientUnits="userSpaceOnUse">
						<stop stopColor={color} />
						<stop offset="1" stopColor={color} stopOpacity="0" />
					</linearGradient>
				</defs>
			)}
			<line
				x1={x}
				x2={x}
				y1={type === "line" ? top + 6 : top}
				y2={bottom}
				stroke={stroke}
				strokeWidth={2}
				strokeLinecap="round"
				strokeDasharray={type === "dash" ? "0 6" : undefined}
			/>
			{type === "line" ? (
				<circle cx={x} cy={top} r={5} fill="var(--bg-primary)" stroke={color} strokeWidth={2} />
			) : type === "dash" ? (
				<circle cx={x} cy={top} r={3} fill={color} />
			) : null}
		</g>
	);
}

/** The dark bubble with the value and, below, its label (the date); in `minimal`, only the value. */
export function MarkerBubble({
	value,
	label,
	type,
	className,
	style,
}: {
	value: ReactNode;
	label?: ReactNode;
	type: ChartMarkerVariant;
	className?: string;
	style?: CSSProperties;
}) {
	return (
		<span className={cx(BUBBLE, "pointer-events-none block px-3 py-2", className)} style={style}>
			<span className="block">{value}</span>
			{label && type !== "minimal" ? (
				<span className="mt-0.5 block font-medium text-tooltip-supporting-text">{label}</span>
			) : null}
		</span>
	);
}

/** What `LineChart` and `BarChart` accept in `marker`. */
export interface ChartMarkerAt {
	/** Position on the horizontal axis (the index of its label). */
	index: number;
	/** In `LineChart`, the series of the marked point. @default 0 */
	series?: number;
	/**
	 * What is drawn at that point, as the `variant` of `ChartMarker`.
	 * - `line`: a hollow dot over a line that fades down.
	 * - `dash`: a filled dot over a dotted line that fades down.
	 * - `minimal`: a plain line with no dot, and only the value in the bubble.
	 * @default "line"
	 */
	variant?: ChartMarkerVariant;
	/** Value of the bubble; by default, the one of the point (or the total of the bar) with `format`. */
	value?: ReactNode;
	/** Second line of the bubble; by default, the label of the axis. */
	label?: ReactNode;
}

/**
 * The bubble over the `<svg>`: it is placed in percentages of the `viewBox` so that it follows the point also before
 * the width is measured.
 */
export function MarkerOverlay({
	at,
	x,
	y,
	width,
	height,
	value,
	label,
}: {
	at: ChartMarkerAt;
	x: number;
	y: number;
	width: number;
	height: number;
	value: ReactNode;
	label?: ReactNode;
}) {
	const type = at.variant ?? "line";
	// Near the top it would go out over what is above the chart: it goes under the point
	const under = y < (type === "minimal" ? 48 : 68);
	return (
		<MarkerBubble
			value={at.value ?? value}
			label={at.label ?? label}
			type={type}
			className="absolute"
			style={{
				left: `${(x / width) * 100}%`,
				top: `calc(${(y / height) * 100}% ${under ? "+" : "-"} 14px)`,
				// Centered on the point, without going past the sides
				transform: `translate(max(${-x}px, min(-50%, ${width - x}px - 100%)), ${under ? "0" : "-100%"})`,
			}}
		/>
	);
}
