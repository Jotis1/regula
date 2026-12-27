import { cx } from "./cx.js";

/** The three dots of a window. Fixed colours, from the card of `BrowserFrame`. */
export function TrafficLights({ colored }: { colored: boolean }) {
	const dot = cx(
		"size-3 rounded-full",
		colored ? "shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" : "bg-[var(--border-primary)]",
	);
	return (
		<div aria-hidden="true" className="flex shrink-0 gap-2">
			<span className={cx(dot, colored && "bg-[#ee6a5f]")} />
			<span className={cx(dot, colored && "bg-[#f5bd4f]")} />
			<span className={cx(dot, colored && "bg-[#61c454]")} />
		</div>
	);
}
