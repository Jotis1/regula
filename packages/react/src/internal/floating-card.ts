// The panel that Popover and HoverCard share.

export type CardPlacement =
	"top" | "top start" | "top end" | "bottom" | "bottom start" | "bottom end" | "left" | "right";

export const CARD =
	"box-border rounded-xl bg-primary_alt p-4 font-body text-sm text-tertiary shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)] outline-none";

/** Where a panel painted in place goes, 8px away from its trigger. Whole classes: Tailwind only finds written ones. */
export const CARD_POSITION: Record<CardPlacement, string> = {
	top: "bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2",
	"top start": "bottom-[calc(100%+8px)] left-0",
	"top end": "right-0 bottom-[calc(100%+8px)]",
	bottom: "top-[calc(100%+8px)] left-1/2 -translate-x-1/2",
	"bottom start": "top-[calc(100%+8px)] left-0",
	"bottom end": "top-[calc(100%+8px)] right-0",
	left: "top-1/2 right-[calc(100%+8px)] -translate-y-1/2",
	right: "top-1/2 left-[calc(100%+8px)] -translate-y-1/2",
};
