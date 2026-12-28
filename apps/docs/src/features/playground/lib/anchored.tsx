// A panel painted open next to its trigger, in the example of a component whose props are not seen when it is closed. The
// trigger goes to the side that leaves room for the panel.
import type { PopoverPlacement } from "@jotis-me/react";
import type { ReactNode } from "react";

const SIDE: Record<PopoverPlacement, string> = {
	top: "items-end justify-center",
	"top start": "items-end justify-start",
	"top end": "items-end justify-end",
	bottom: "items-start justify-center",
	"bottom start": "items-start justify-start",
	"bottom end": "items-start justify-end",
	left: "items-center justify-end",
	right: "items-center justify-start",
};

export function Anchored({
	placement = "bottom start",
	height,
	children,
}: {
	placement?: PopoverPlacement;
	/** Room for the trigger and the panel, in px. */
	height: number;
	children: ReactNode;
}) {
	return (
		<div className={`flex w-full ${SIDE[placement]}`} style={{ height }}>
			{children}
		</div>
	);
}
