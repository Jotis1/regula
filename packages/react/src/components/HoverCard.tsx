"use client";

import { cloneElement, isValidElement, type ReactElement, type ReactNode, useId } from "react";
import { Focusable, Popover, PreviewTrigger } from "react-aria-components";
import { cx } from "../internal/cx.js";
import { CARD, CARD_POSITION, type CardPlacement } from "../internal/floating-card.js";
import { FLOAT } from "../internal/motion.js";

export interface HoverCardProps {
	/** The element with more to tell: a link or a button. It has to be focusable and pass `ref` and props to the DOM. */
	children: ReactNode;
	/** What the card shows. Nothing essential: on a touch screen, a tap follows the link and shows no card. */
	content: ReactNode;
	/**
	 * Side of the element the card comes out of. If it does not fit, it flips.
	 * @default "bottom start"
	 */
	placement?: CardPlacement;
	/**
	 * Width of the card, in px. It never goes over the window.
	 * @default 320
	 */
	width?: number;
	/** Forces the card visible, painted in place (previews and screenshots). */
	open?: boolean;
	/** Extra classes for the card, merged with the component's own. */
	className?: string;
}

/**
 * Card with more about an element, shown on hover or keyboard focus. It stays while the pointer is on the element or on
 * the card, Tab goes into it and Escape closes it.
 */
export function HoverCard({
	children,
	content,
	placement = "bottom start",
	width = 320,
	open,
	className,
}: HoverCardProps) {
	const id = useId();
	const card = cx(CARD, className);
	if (open)
		return (
			<span className="relative inline-flex">
				{isValidElement(children)
					? cloneElement(children as ReactElement<Record<string, unknown>>, {
							"aria-describedby": id,
						})
					: children}
				<div
					id={id}
					className={cx(card, "absolute z-30", CARD_POSITION[placement])}
					style={{ width }}
				>
					{content}
				</div>
			</span>
		);
	return (
		<PreviewTrigger delay={300} closeDelay={200}>
			<Focusable>{children as React.ComponentProps<typeof Focusable>["children"]}</Focusable>
			{/* Not `Floating`: giving the focus back by hand would open the card again */}
			<Popover
				placement={placement}
				offset={8}
				className={cx(FLOAT, "z-30 max-w-[calc(100vw-24px)] outline-none")}
			>
				<div className={cx(card, "max-h-[inherit] max-w-full overflow-y-auto")} style={{ width }}>
					{content}
				</div>
			</Popover>
		</PreviewTrigger>
	);
}
