"use client";

import { type ReactNode, useId } from "react";
import { Dialog, DialogTrigger, Pressable } from "react-aria-components";
import { cx } from "../internal/cx.js";
import { Floating } from "../internal/floating.js";
import { CARD, CARD_POSITION, type CardPlacement } from "../internal/floating-card.js";
import { useControllable } from "../internal/use-controllable.js";

export type PopoverPlacement = CardPlacement;

export interface PopoverProps {
	/** The button that opens the panel. It has to pass `ref` and props to the DOM, like `Button`. */
	trigger: ReactNode;
	/** What goes in the panel: a short form, some options, a text with a link. */
	children: ReactNode;
	/** Title of the panel. It also names it for screen readers. */
	title?: ReactNode;
	/** Name of the panel when it has no `title`. */
	"aria-label"?: string;
	/**
	 * Side of the button the panel comes out of. If it does not fit, it flips.
	 * @default "bottom start"
	 */
	placement?: PopoverPlacement;
	/**
	 * Width of the panel, in px. It never goes over the window.
	 * @default 320
	 */
	width?: number;
	/** Whether the panel is open (controlled). */
	open?: boolean;
	/** Whether the panel starts open (uncontrolled). */
	defaultOpen?: boolean;
	/** Called when the panel asks to open or close. With `open`, update it here or the panel never changes. */
	onOpenChange?: (open: boolean) => void;
	/** Paints the panel open next to its button, without a floating layer or taking the focus: for previews. */
	contained?: boolean;
	/** Extra classes for the panel, merged with the component's own. */
	className?: string;
}

/**
 * Panel with free content that opens when its button is pressed. Escape and a press outside close it, and the focus goes
 * back to the button.
 */
export function Popover({
	trigger,
	children,
	title,
	"aria-label": ariaLabel,
	placement = "bottom start",
	width = 320,
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	contained,
	className,
}: PopoverProps) {
	const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
	const titleId = useId();
	const named = title !== undefined && title !== null;
	const name = named ? { "aria-labelledby": titleId } : { "aria-label": ariaLabel };
	const content = (
		<>
			{named ? (
				<p id={titleId} className="m-0 mb-1 text-md font-semibold text-primary">
					{title}
				</p>
			) : null}
			{children}
		</>
	);
	const panel = cx(CARD, className);

	if (contained)
		return (
			<span className="relative inline-flex">
				{trigger}
				<div
					role="dialog"
					{...name}
					className={cx(panel, "absolute z-30", CARD_POSITION[placement])}
					style={{ width }}
				>
					{content}
				</div>
			</span>
		);
	return (
		<DialogTrigger isOpen={open} onOpenChange={setOpen}>
			<Pressable>{trigger as React.ComponentProps<typeof Pressable>["children"]}</Pressable>
			<Floating placement={placement} offset={8} className="z-30 max-w-[calc(100vw-24px)] outline-none">
				<Dialog
					{...name}
					className={cx(panel, "max-h-[inherit] max-w-full overflow-y-auto")}
					style={{ width }}
				>
					{content}
				</Dialog>
			</Floating>
		</DialogTrigger>
	);
}
