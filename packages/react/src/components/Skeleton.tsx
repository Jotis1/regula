import { cx } from "../internal/cx.js";

export interface SkeletonProps {
	/** By default, `100%`. */
	width?: number | string;
	/** By default, 16px. */
	height?: number | string;
	/** Radius; by default, `radius-md`. */
	radius?: number | string;
	/** Circle, for avatars. */
	circle?: boolean;
	/** N lines of text of 12px; the last one at 60%. */
	lines?: number;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Soft pulse from the guide (1.4 s); no animation if the system asks for less motion
const BLOCK =
	"block rounded-md bg-tertiary motion-safe:animate-[pulse_1.4s_ease-in-out_infinite] motion-reduce:animate-none";

/** Gray block that holds the place of the content while it loads. It imitates the real shape. */
export function Skeleton({ width, height, radius, circle, lines, className }: SkeletonProps) {
	if (lines)
		return (
			<div aria-hidden="true" className={cx("flex flex-col gap-2", className)}>
				{Array.from({ length: lines }, (_, i) => (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: identical lines with no identity of their own
						key={i}
						className={BLOCK}
						style={{ height: 12, width: i === lines - 1 ? "60%" : "100%" }}
					/>
				))}
			</div>
		);
	return (
		<span
			aria-hidden="true"
			className={cx(BLOCK, circle && "rounded-full", className)}
			style={{ width: width ?? "100%", height: height ?? 16, borderRadius: radius }}
		/>
	);
}
