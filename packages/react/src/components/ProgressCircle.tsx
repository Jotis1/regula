import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { ADVANCE } from "../internal/motion.js";
import { Percent } from "../internal/tween-text.js";

export type ProgressCircleSize = "xxs" | "xs" | "sm" | "md" | "lg";
export type ProgressCircleShape = "circle" | "half";

export interface ProgressCircleProps {
	/** From 0 to 100. Outside that range it is clamped. */
	value: number;
	/**
	 * Diameter: `xxs` 64 - `xs` 160 - `sm` 200 - `md` 240 - `lg` 280. The half circle has the same width and a bit more
	 * than half the height.
	 * @default "md"
	 */
	size?: ProgressCircleSize;
	/**
	 * Full circle (it starts at the top) or half circle (from left to right).
	 * @default "circle"
	 */
	shape?: ProgressCircleShape;
	/** What is progressing ("Active users"): over the value, or below it in `xxs`. It also names the bar. */
	label?: ReactNode;
	/** Text of the value. By default, the rounded percentage ("40%"). */
	valueText?: string;
	/** Name of the bar if there is no `label` or it is not text. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Sizes of node 1084:2717 of the Figma: the stroke width is a tenth of the diameter (6px in `xxs`)
const SIZE: Record<ProgressCircleSize, number> = { xxs: 64, xs: 160, sm: 200, md: 240, lg: 280 };
const STROKE: Record<ProgressCircleSize, number> = { xxs: 6, xs: 16, sm: 20, md: 24, lg: 28 };
// How far the «label and value» block goes down from the centre in the semicircle (in `xxs` the value goes inside, with
// no label)
const HALF_SHIFT: Record<ProgressCircleSize, number> = { xxs: -2.5, xs: 17, sm: 23, md: 30, lg: 33 };
const VALUE: Record<ProgressCircleSize, string> = {
	xxs: "text-sm font-semibold",
	xs: "text-display-xs",
	sm: "text-display-sm",
	md: "text-display-md tracking-[-0.02em]",
	lg: "text-display-lg tracking-[-0.02em]",
};
const LABEL: Record<ProgressCircleSize, string> = {
	xxs: "text-xs",
	xs: "text-xs",
	sm: "text-xs",
	md: "text-sm",
	lg: "text-sm",
};

/** Progress in a circle or semicircle with its value and a label, from 64 to 280px. It is painted on the server. */
export function ProgressCircle({
	value,
	size = "md",
	shape = "circle",
	label,
	valueText,
	"aria-label": ariaLabel,
	className,
}: ProgressCircleProps) {
	const v = Math.max(0, Math.min(100, value || 0));
	const d = SIZE[size];
	const sw = STROKE[size];
	const r = d / 2 - sw / 2;
	const half = shape === "half";
	const height = half ? d / 2 + sw / 2 : d;
	const name = ariaLabel ?? (typeof label === "string" ? label : undefined);
	const small = size === "xxs";
	// The circle starts at the top and turns to the right; the semicircle, from left to right over the top
	const track = half ? `M ${sw / 2} ${d / 2} A ${r} ${r} 0 0 1 ${d - sw / 2} ${d / 2}` : undefined;
	const draw = (stroke: string, dash?: string) => {
		const common = {
			fill: "none",
			strokeWidth: sw,
			strokeLinecap: "round" as const,
			pathLength: 100,
			strokeDasharray: dash,
			className: stroke,
		};
		return half ? (
			<path d={track} {...common} />
		) : (
			<circle cx={d / 2} cy={d / 2} r={r} transform={`rotate(-90 ${d / 2} ${d / 2})`} {...common} />
		);
	};

	return (
		<div
			role="progressbar"
			aria-valuenow={v}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuetext={valueText}
			aria-label={name}
			className={cx(
				"relative inline-flex font-body",
				small && "flex-col items-center gap-1",
				className,
			)}
		>
			<div className="relative flex-none" style={{ width: d, height }}>
				<svg
					width={d}
					height={height}
					viewBox={`0 0 ${d} ${height}`}
					aria-hidden="true"
					className="block"
				>
					{draw("stroke-[var(--border-secondary)]")}
					{/* With 0 it is not seen: the round cap would leave a dot */}
					{draw(
						cx("stroke-[var(--fg-brand-primary)]", ADVANCE, v === 0 && "opacity-0"),
						`${v} 100`,
					)}
				</svg>
				<div
					aria-hidden="true"
					className="absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
					// Seven tenths of the ring: what fits inside it over the value
					style={{ width: d * 0.7, top: half ? `calc(50% + ${HALF_SHIFT[size]}px)` : "50%" }}
				>
					{!small && label != null ? (
						<span
							className={cx(
								"max-w-full font-medium text-tertiary text-balance wrap-break-word",
								LABEL[size],
							)}
						>
							{label}
						</span>
					) : null}
					<span
						className={cx(
							"font-semibold text-primary",
							small ? "font-body" : "font-display",
							VALUE[size],
						)}
					>
						{valueText ?? <Percent value={Math.round(v)} />}
					</span>
				</div>
			</div>
			{small && label != null ? (
				<span
					aria-hidden="true"
					className={cx("whitespace-nowrap font-medium text-tertiary", LABEL[size])}
				>
					{label}
				</span>
			) : null}
		</div>
	);
}
