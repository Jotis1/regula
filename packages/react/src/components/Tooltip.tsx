"use client";

import {
	cloneElement,
	type DOMAttributes,
	isValidElement,
	type ReactElement,
	type ReactNode,
	useId,
} from "react";
import {
	Tooltip as AriaTooltip,
	Focusable,
	OverlayArrow,
	type Placement,
	TooltipTrigger,
} from "react-aria-components";
import { ARROWS, BUBBLE, type BubbleAlign, type BubbleSide, OPEN_POSITION } from "../internal/bubble.js";
import { cx } from "../internal/cx.js";

// What Focusable of React Aria asks of its child: a DOM element that takes its props
type FocusableChild = ReactElement<DOMAttributes<Element>, string>;

export interface TooltipProps {
	/** The text of the tooltip. */
	title: ReactNode;
	/** Second line, in `tooltip-supporting-text`. */
	text?: ReactNode;
	/** Forces the tooltip to be visible (previews and screenshots). */
	open?: boolean;
	/**
	 * Side of the element where the bubble appears. If it does not fit, it flips.
	 * @default "top"
	 */
	placement?: BubbleSide;
	/**
	 * Arrow: `center` (over the centre of the element), `start` or `end` (12px from the corner of the bubble), or
	 * `false` to remove it.
	 * @default "center"
	 */
	arrow?: BubbleAlign | false;
	/**
	 * The element that triggers it: it has to be able to take the focus and pass `ref` and props to the DOM, like
	 * `Button`.
	 */
	children: ReactNode;
}

// Fade of 100 ms. If another one comes out while this one leaves, this one stops showing at once: there are never two
// at a time
const FADE =
	"data-entering:opacity-0 data-exiting:pointer-events-none data-exiting:opacity-0 data-exiting:has-[~[role=tooltip]]:invisible motion-safe:transition-opacity motion-safe:duration-100";
const SUB = "mt-1 block font-medium text-tooltip-supporting-text";
/**
 * Dark bubble that explains a control on hover or on focus; Escape closes it.
 * Nothing essential inside: on mobile there is no hover.
 */
export function Tooltip({ title, text, open, placement = "top", arrow = "center", children }: TooltipProps) {
	const id = useId();
	const padding = text ? "p-3" : "px-3 py-2";
	const align = arrow === false ? "center" : arrow;
	const vertical = placement === "top" || placement === "bottom";
	// Above or below and centered, React Aria places the arrow over the center of the element; the rest, by hand on the
	// edge
	const centered = arrow === "center" && vertical;
	const staticArrow = arrow !== false && !centered;
	const ariaPlacement = (
		align === "center"
			? placement
			: `${placement} ${align === "start" ? (vertical ? "start" : "top") : vertical ? "end" : "bottom"}`
	) as Placement;
	const content = (
		<>
			{title}
			{text ? <span className={SUB}>{text}</span> : null}
		</>
	);

	if (open) {
		// Forced (preview): inline over the trigger, as in the guide, without a floating layer
		return (
			<span className="relative inline-flex">
				{isValidElement(children)
					? cloneElement(children as ReactElement<Record<string, unknown>>, {
							"aria-describedby": id,
						})
					: children}
				<span
					id={id}
					role="tooltip"
					className={cx(
						BUBBLE,
						arrow === false ? null : ARROWS[placement][arrow],
						padding,
						"pointer-events-none absolute",
						OPEN_POSITION[placement][align],
					)}
				>
					{content}
				</span>
			</span>
		);
	}

	return (
		<TooltipTrigger delay={300} closeDelay={0}>
			<Focusable>{children as FocusableChild}</Focusable>
			<AriaTooltip
				placement={ariaPlacement}
				offset={10}
				className={({ placement: actual }) =>
					cx(
						BUBBLE,
						FADE,
						padding,
						staticArrow && ARROWS[(actual as BubbleSide | null) ?? placement][align],
					)
				}
			>
				{centered ? (
					<OverlayArrow className="group">
						<svg
							width={12}
							height={6}
							viewBox="0 0 12 6"
							aria-hidden="true"
							className="block fill-[var(--bg-primary-solid)] group-data-[placement=bottom]:rotate-180"
						>
							<path d="M0 0 L6 6 L12 0 Z" />
						</svg>
					</OverlayArrow>
				) : null}
				{content}
			</AriaTooltip>
		</TooltipTrigger>
	);
}
