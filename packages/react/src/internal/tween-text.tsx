"use client";

import { useTween } from "./use-tween.js";

/**
 * A number that goes through the values in between when it changes. While it moves, what is seen is hidden from
 * screen readers, which only find the final value.
 */
export function TweenText({ value, text }: { value: number; text: (v: number, moving: boolean) => string }) {
	const shown = useTween({ value: [value] }).value[0] ?? value;
	const final = text(value, false);
	// From or to something that is not a number there are no values in between
	if (shown === value || !Number.isFinite(shown)) return final;
	return (
		<>
			<span aria-hidden="true">{text(shown, true)}</span>
			<span className="sr-only">{final}</span>
		</>
	);
}

/** The percentage of `ProgressBar` and `ProgressCircle`: a whole number while it moves. */
export function Percent({ value }: { value: number }) {
	return <TweenText value={value} text={(v, moving) => `${moving ? Math.round(v) : v}%`} />;
}
