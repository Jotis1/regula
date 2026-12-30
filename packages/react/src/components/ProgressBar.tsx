import { cx } from "../internal/cx.js";
import { ADVANCE } from "../internal/motion.js";
import { Percent } from "../internal/tween-text.js";

export interface ProgressBarProps {
	/** From 0 to 100. The percentage is shown without decimals. */
	value: number;
	/**
	 * Percentage on the right (the default), below or with no text. `top-floating` and `bottom-floating` put it in a
	 * bubble that follows the end of the bar, above or below.
	 */
	valuePosition?: "right" | "bottom" | "top-floating" | "bottom-floating" | false;
	/**
	 * Colour of the bar. `warning` and `error` warn of a limit: say in text what is happening too.
	 * @default "brand"
	 */
	color?: "brand" | "success" | "warning" | "error";
	/** What is progressing: "Budget used", "Upload". */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const FILL = {
	brand: "bg-fg-brand-primary",
	success: "bg-fg-success-primary",
	warning: "bg-fg-warning-primary",
	error: "bg-fg-error-primary",
};

/** Progress bar of 8px with the percentage on the right, below or in a floating bubble. */
export function ProgressBar({
	value,
	valuePosition = "right",
	color = "brand",
	"aria-label": ariaLabel,
	className,
}: ProgressBarProps) {
	const v = Math.max(0, Math.min(100, value || 0));
	const percent = Math.round(v);
	const bottom = valuePosition === "bottom";
	const floating = valuePosition === "top-floating" || valuePosition === "bottom-floating";
	// What has started always shows: under 3 % it would be too thin to see. A 0 paints nothing
	const width = `${v && Math.max(v, 3)}%`;

	if (floating) {
		const top = valuePosition === "top-floating";
		return (
			// The bubble sticks out of the bar: the space it takes is reserved with padding so as not to step on what is next to
			// it
			<div className={cx("w-full font-body", top ? "pt-[42px]" : "pb-[38px]", className)}>
				<div
					role="progressbar"
					aria-valuenow={percent}
					aria-valuemin={0}
					aria-valuemax={100}
					aria-label={ariaLabel}
					className="relative h-2 w-full rounded-full bg-quaternary"
				>
					<div className={cx("h-full rounded-full", FILL[color], ADVANCE)} style={{ width }} />
					{/* Decorative: `aria-valuenow` already says the value */}
					<span
						aria-hidden="true"
						className={cx(
							"absolute -translate-x-1/2 whitespace-nowrap rounded-md bg-primary_alt px-3 py-2 text-xs font-semibold leading-[18px] text-secondary shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)]",
							top ? "bottom-[calc(100%+12px)]" : "top-4",
							ADVANCE,
						)}
						// Half of «100%», the widest: it never goes over the ends of the bar
						style={{ left: `clamp(27px, ${width}, calc(100% - 27px))` }}
					>
						<Percent value={percent} />
					</span>
				</div>
			</div>
		);
	}

	return (
		<div
			className={cx(
				"flex w-full min-w-0 items-center gap-3 font-body text-sm font-medium text-secondary",
				bottom && "flex-col items-end gap-2",
				className,
			)}
		>
			<div
				role="progressbar"
				aria-valuenow={percent}
				aria-valuemin={0}
				aria-valuemax={100}
				aria-label={ariaLabel}
				className={cx(
					"h-2 w-full overflow-hidden rounded-full bg-quaternary",
					bottom ? "flex-none" : "flex-1",
				)}
			>
				<div className={cx("h-full rounded-full", FILL[color], ADVANCE)} style={{ width }} />
			</div>
			{valuePosition ? (
				<span className="tabular-nums">
					<Percent value={percent} />
				</span>
			) : null}
		</div>
	);
}
