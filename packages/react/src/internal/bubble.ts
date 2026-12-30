// Look of the dark bubble of `Tooltip`, which `CopyTooltip` shares so that both notices are the same.

/** The bubble: `bg-primary-solid` background, 12px semibold white text, `radius-lg` and `shadow-lg`. */
export const BUBBLE =
	"z-20 w-max max-w-[min(320px,calc(100vw-24px))] rounded-lg wrap-break-word bg-primary-solid font-body text-xs font-semibold text-white shadow-lg";

/** Arrow of 12×6 centered at the bottom, in the color of the bubble, for a bubble above its element. */
export const ARROW =
	"after:absolute after:top-full after:left-1/2 after:-ml-1.5 after:border-[6px] after:border-b-0 after:border-transparent after:border-t-[var(--bg-primary-solid)]";

/** The same arrow, but at the top and pointing up, for a bubble below its element. */
export const ARROW_UP =
	"after:absolute after:bottom-full after:left-1/2 after:-ml-1.5 after:border-[6px] after:border-t-0 after:border-transparent after:border-b-[var(--bg-primary-solid)]";

/** Side of the trigger where the bubble goes. */
export type BubbleSide = "top" | "bottom" | "left" | "right";
/** Where the arrow goes on the edge of the bubble: centred, or 12px from its start or its end. */
export type BubbleAlign = "center" | "start" | "end";

// Whole classes, not composed: Tailwind only generates the ones it finds written.
const ARROW_BASE = "after:absolute after:border-[6px] after:border-transparent";

/**
 * 6px arrow on the edge of the bubble that faces the trigger. `top`: bubble above, arrow at the bottom; `bottom`:
 * bubble below, arrow at the top; `left` and `right`: bubble on that side, arrow on the opposite edge.
 */
export const ARROWS: Record<BubbleSide, Record<BubbleAlign, string>> = {
	top: {
		center: ARROW,
		start: `${ARROW_BASE} after:top-full after:left-3 after:border-b-0 after:border-t-[var(--bg-primary-solid)]`,
		end: `${ARROW_BASE} after:top-full after:right-3 after:border-b-0 after:border-t-[var(--bg-primary-solid)]`,
	},
	bottom: {
		center: ARROW_UP,
		start: `${ARROW_BASE} after:bottom-full after:left-3 after:border-t-0 after:border-b-[var(--bg-primary-solid)]`,
		end: `${ARROW_BASE} after:bottom-full after:right-3 after:border-t-0 after:border-b-[var(--bg-primary-solid)]`,
	},
	left: {
		center: `${ARROW_BASE} after:left-full after:top-1/2 after:-mt-1.5 after:border-r-0 after:border-l-[var(--bg-primary-solid)]`,
		start: `${ARROW_BASE} after:left-full after:top-3 after:border-r-0 after:border-l-[var(--bg-primary-solid)]`,
		end: `${ARROW_BASE} after:left-full after:bottom-3 after:border-r-0 after:border-l-[var(--bg-primary-solid)]`,
	},
	right: {
		center: `${ARROW_BASE} after:right-full after:top-1/2 after:-mt-1.5 after:border-l-0 after:border-r-[var(--bg-primary-solid)]`,
		start: `${ARROW_BASE} after:right-full after:top-3 after:border-l-0 after:border-r-[var(--bg-primary-solid)]`,
		end: `${ARROW_BASE} after:right-full after:bottom-3 after:border-l-0 after:border-r-[var(--bg-primary-solid)]`,
	},
};

/** Where the bubble of a preview (`open`) is placed relative to its trigger, 10px away. */
export const OPEN_POSITION: Record<BubbleSide, Record<BubbleAlign, string>> = {
	top: {
		center: "bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2",
		start: "bottom-[calc(100%+10px)] left-0",
		end: "bottom-[calc(100%+10px)] right-0",
	},
	bottom: {
		center: "top-[calc(100%+10px)] left-1/2 -translate-x-1/2",
		start: "top-[calc(100%+10px)] left-0",
		end: "top-[calc(100%+10px)] right-0",
	},
	left: {
		center: "right-[calc(100%+10px)] top-1/2 -translate-y-1/2",
		start: "right-[calc(100%+10px)] top-0",
		end: "right-[calc(100%+10px)] bottom-0",
	},
	right: {
		center: "left-[calc(100%+10px)] top-1/2 -translate-y-1/2",
		start: "left-[calc(100%+10px)] top-0",
		end: "left-[calc(100%+10px)] bottom-0",
	},
};
