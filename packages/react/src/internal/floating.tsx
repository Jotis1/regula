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

/** El `Popover` de React Aria con la entrada y la salida comunes de los paneles flotantes. */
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
	// Abierto otra vez a mitad de la salida, el contenido se monta de nuevo: una lista solo toma el foco al montarse
	const opening = useRef(0);
	const wasOpen = useRef(open);
	if (open !== wasOpen.current) {
		wasOpen.current = open;
		if (open) opening.current += 1;
	}
	return <Fragment key={opening.current}>{children}</Fragment>;
}
