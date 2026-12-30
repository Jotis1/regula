// Background of the layers (Modal, Slideout, CommandMenu): `bg-overlay` at 70 % with a 16px blur.
// `contained` paints it inside its container (absolute) instead of over the whole window, for the previews.
export const OVERLAY = "z-50 flex bg-overlay/70 p-4 [backdrop-filter:var(--backdrop-blur-lg)]";
export const OVERLAY_POSITION = (contained?: boolean) => (contained ? "absolute inset-0" : "fixed inset-0");
