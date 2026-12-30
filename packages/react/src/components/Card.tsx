import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../internal/cx.js";

export interface CardProps extends HTMLAttributes<HTMLElement> {
	/** On top and without padding, so that its line goes from side to side: for `CardHeader`, which brings its own. */
	header?: ReactNode;
	/**
	 * `md`: 24px of padding and `radius-2xl`. `sm`: 16px and `radius-xl`, for the ones in a row or in a column.
	 * @default "md"
	 */
	size?: "sm" | "md";
	/**
	 * The root element: `li` in a list, `article` for what makes sense on its own.
	 * @default "div"
	 */
	as?: "div" | "li" | "article" | "section";
	/** The content, with the padding of the card. */
	children?: ReactNode;
}

const ROOT = { sm: "rounded-xl", md: "rounded-2xl" };
const PADDING = { sm: "p-4", md: "p-6" };

/**
 * The plain box: background, border, radius and padding, and nothing that can be pressed. For a card that goes
 * somewhere, `LinkCard`. The native attributes and `className` go to the root.
 */
export function Card({ header, size = "md", as: Root = "div", className, children, ...props }: CardProps) {
	return (
		<Root
			className={cx(
				"min-w-0 border border-secondary bg-primary font-body text-primary wrap-anywhere",
				ROOT[size],
				!header && PADDING[size],
				className,
			)}
			{...props}
		>
			{header}
			{header && children != null ? <div className={PADDING[size]}>{children}</div> : children}
		</Root>
	);
}
