import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../internal/cx.js";

export interface CardProps extends HTMLAttributes<HTMLElement> {
	/**
	 * A `CardHeader` on top, without padding.
	 * @deprecated Put `CardHeader` inside, with the content in a `CardBody`. It goes away in 2.0.
	 */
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
	/** The parts (`CardImage`, `CardHeader`, `CardBody`, `CardFooter`), or any content, with the padding of the card. */
	children?: ReactNode;
}

const ROOT = { sm: "rounded-xl", md: "rounded-2xl" };
const PADDING = { sm: "p-4", md: "p-6" };
/** What the parts read. In CSS and not in a context, which does not reach the children written in an Astro page. */
const PARTS = {
	sm: "[--card-pad:1rem] [--card-corner:calc(var(--radius-xl)-1px)]",
	md: "[--card-pad:1.5rem] [--card-corner:calc(var(--radius-2xl)-1px)]",
};
/** With parts, each one brings its padding. Astro wraps the children in elements of its own. */
const WITH_PARTS =
	"has-[>[data-card-part],>:is(astro-slot,astro-static-slot,astro-island)_[data-card-part]]:flex has-[>[data-card-part],>:is(astro-slot,astro-static-slot,astro-island)_[data-card-part]]:flex-col has-[>[data-card-part],>:is(astro-slot,astro-static-slot,astro-island)_[data-card-part]]:p-0 [&>:is(astro-slot,astro-static-slot)]:contents";

/**
 * The plain box: background, border, radius and padding, and nothing that can be pressed. Inside, `CardImage`,
 * `CardHeader`, `CardBody` and `CardFooter`, or any content. For a card that goes somewhere, `LinkCard`. The native
 * attributes and `className` go to the root.
 */
export function Card({ header, size = "md", as: Root = "div", className, children, ...props }: CardProps) {
	return (
		<Root
			className={cx(
				"min-w-0 border border-secondary bg-primary font-body text-primary wrap-anywhere",
				ROOT[size],
				// `header` keeps its 24px in both sizes, also inside another card
				header ? PARTS.md : [PADDING[size], PARTS[size], WITH_PARTS],
				className,
			)}
			{...props}
		>
			{header}
			{header && children != null ? <div className={PADDING[size]}>{children}</div> : children}
		</Root>
	);
}
