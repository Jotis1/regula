"use client";

import { Fragment, type ReactNode, type RefObject, useRef } from "react";
import { Popover, type PopoverProps } from "react-aria-components";
import { cx } from "./cx.js";
import { FLOAT } from "./motion.js";
import { useReturnFocus } from "./return-focus.js";

interface FloatingProps extends Omit<PopoverProps, "className" | "children"> {
	className?: string;
	children: ReactNode;
}

/** The `Popover` of React Aria with the entrance and exit common to the floating panels. */
export function Floating({ className, children, ...rest }: FloatingProps) {
	const panel = useRef<HTMLElement>(null);
	return (
		<Popover {...rest} ref={panel} className={cx(FLOAT, className)}>
			{({ isExiting }) => (
				<Contents panel={panel} open={!isExiting}>
					{children}
				</Contents>
			)}
		</Popover>
	);
}

function Contents({
	panel,
	open,
	children,
}: {
	panel: RefObject<HTMLElement | null>;
	open: boolean;
	children: ReactNode;
}) {
	useReturnFocus(panel, open);
	// Opened again halfway through the exit, the content is mounted anew: a list only takes the focus when it mounts
	const opening = useRef(0);
	const wasOpen = useRef(open);
	if (open !== wasOpen.current) {
		wasOpen.current = open;
		if (open) opening.current += 1;
	}
	return <Fragment key={opening.current}>{children}</Fragment>;
}
