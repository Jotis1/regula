// The motion of the components (STA-003): 100 ms on press, 200 on choosing, 260 on entering or when a value changes and
// 160 on leaving, always with the same curve. Everything goes with `motion-safe`: with reduced motion, the change is
// immediate.

/**
 * Button that gives way when pressed. While it is shrunk, a pseudo-element keeps the area that can be pressed: without
 * it, a click on the edge is lost. It is in percentages because what it shrinks grows with the size. The one that opens
 * a panel (`aria-expanded`) does not shrink: the panel takes its position from the button and, if it measures it
 * shrunk, it stays out of place.
 */
export const PRESS =
	"transition-[color,background-color,scale] duration-100 ease-linear motion-safe:not-disabled:not-aria-disabled:not-[[aria-expanded]]:active:scale-97 motion-safe:active:after:absolute motion-safe:active:after:-inset-[2%] motion-safe:active:after:content-['']";

/**
 * Floating panel: it comes out of whoever opens it and goes back towards it. It moves and does not change size: React
 * Aria measures the options on opening to leave the chosen one in view, and with the panel shrunk it scrolled the page,
 * which closes the list.
 */
export const FLOAT =
	"data-entering:opacity-0 data-exiting:pointer-events-none data-exiting:opacity-0 data-[placement=bottom]:data-entering:-translate-y-1 data-[placement=bottom]:data-exiting:-translate-y-1 data-[placement=top]:data-entering:translate-y-1 data-[placement=top]:data-exiting:translate-y-1 data-[placement=left]:data-entering:translate-x-1 data-[placement=left]:data-exiting:translate-x-1 data-[placement=right]:data-entering:-translate-x-1 data-[placement=right]:data-exiting:-translate-x-1 motion-safe:transition-[opacity,translate] motion-safe:duration-160 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";

/**
 * Attributes of what is folded: out of reach of the focus and the screen reader from the moment it starts to close.
 * `aria-hidden` is not needed in a browser, but the tests of the apps run in jsdom, which does not understand `inert`.
 */
export const folded = (open: boolean) => (open ? {} : { inert: true, "aria-hidden": true });
/** What folds: `FOLD` on the outside, `FOLD_INNER` inside, and `_OPEN` on both when it is open. */
export const FOLD =
	"grid grid-rows-[0fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";
export const FOLD_OPEN = "grid-rows-[1fr]";
export const FOLD_INNER = "min-h-0 min-w-0 overflow-hidden";
// It clips only while it moves: fully open, the focus ring and the shadows are seen whole
export const FOLD_INNER_OPEN =
	"overflow-visible motion-safe:transition-[overflow] motion-safe:transition-discrete motion-safe:delay-260 motion-safe:duration-0";

/** The same for a `<details>` with `group/disclosure`, without JavaScript. */
export const FOLD_DETAILS =
	"details-content:grid details-content:grid-rows-[0fr] open:details-content:grid-rows-[1fr] motion-safe:details-content:transition-[grid-template-rows,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-260 motion-safe:details-content:ease-[cubic-bezier(.2,.7,.2,1)]";
export const FOLD_DETAILS_INNER =
	"min-h-0 min-w-0 overflow-hidden group-open/disclosure:overflow-visible motion-safe:group-open/disclosure:transition-[overflow] motion-safe:group-open/disclosure:transition-discrete motion-safe:group-open/disclosure:delay-260 motion-safe:group-open/disclosure:duration-0";

/** Bar or arc that moves forward to its new value. */
export const ADVANCE =
	"motion-safe:transition-[width,left,opacity,stroke-dasharray] motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";
