import type { HTMLAttributes } from "react";
import { cx } from "../internal/cx.js";

/** The size of the squares. */
export type TransparencyGridSize = "sm" | "md";

export interface TransparencyGridProps extends HTMLAttributes<HTMLDivElement> {
	/**
	 * Size of each square: `sm` 8px and `md` 16px.
	 * @default "sm"
	 */
	size?: TransparencyGridSize;
}

// Checkerboard of two gradient layers, with the background tokens so that it follows the theme: `bg-secondary` over
// `bg-primary`. The classes are written whole so that Tailwind finds them.
const SIZE: Record<TransparencyGridSize, string> = {
	sm: "bg-[length:16px_16px] bg-[position:0_0,8px_8px] bg-[image:linear-gradient(45deg,var(--bg-secondary)_25%,transparent_25%,transparent_75%,var(--bg-secondary)_75%),linear-gradient(45deg,var(--bg-secondary)_25%,transparent_25%,transparent_75%,var(--bg-secondary)_75%)]",
	md: "bg-[length:32px_32px] bg-[position:0_0,16px_16px] bg-[image:linear-gradient(45deg,var(--bg-secondary)_25%,transparent_25%,transparent_75%,var(--bg-secondary)_75%),linear-gradient(45deg,var(--bg-secondary)_25%,transparent_25%,transparent_75%,var(--bg-secondary)_75%)]",
};

/**
 * Checkerboard background that indicates transparency: it goes behind whatever has gaps (a camera frame, a scene with a
 * transparent background, a swatch). It is decorative, with no role in the accessibility tree. It accepts the
 * attributes of a `div` (`className`, `style`, `aria-hidden`…) and is rendered on the server, without JavaScript.
 */
export function TransparencyGrid({ size = "sm", className, children, ...rest }: TransparencyGridProps) {
	return (
		<div {...rest} className={cx("bg-primary", SIZE[size], className)}>
			{children}
		</div>
	);
}
