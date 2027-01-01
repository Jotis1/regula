import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Line } from "../internal/line.js";

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
	/** On the left: a link, a date… */
	start?: ReactNode;
	/** Buttons on the right, or below if they do not fit: the main action goes last. */
	actions?: ReactNode;
	/**
	 * Top line in `border-secondary`.
	 * @default true
	 */
	divider?: boolean;
	/** Any other content, instead of `start` and `actions`. */
	children?: ReactNode;
}

/** Footer of a card, always at the bottom: also when the card next to it has a longer text. */
export function CardFooter({
	start,
	actions,
	divider = true,
	className,
	children,
	...props
}: CardFooterProps) {
	return (
		<div data-card-part="footer" className={cx("mt-auto font-body", className)} {...props}>
			{divider ? <Line /> : null}
			<div
				className={cx(
					"flex flex-wrap items-center gap-4 px-(--card-pad,1.5rem)",
					divider ? "py-[calc(var(--card-pad,1.5rem)/2+0.25rem)]" : "pb-(--card-pad,1.5rem)",
				)}
			>
				{children ?? (
					<>
						{start}
						{actions ? (
							<div className="ml-auto flex flex-wrap items-center gap-3">{actions}</div>
						) : null}
					</>
				)}
			</div>
		</div>
	);
}
