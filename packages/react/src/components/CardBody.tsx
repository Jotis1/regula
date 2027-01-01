import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../internal/cx.js";

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
	/** The content. */
	children?: ReactNode;
}

/** Content of a card that has other parts, with the padding of the card. It fills the height, so the footer stays down. */
export function CardBody({ className, children, ...props }: CardBodyProps) {
	return (
		<div
			data-card-part="body"
			className={cx(
				// After a header without its line, the header already leaves the space
				"min-w-0 flex-1 p-(--card-pad,1.5rem) [[data-card-part=plain-header]+&]:pt-0",
				className,
			)}
			{...props}
		>
			{children}
		</div>
	);
}
