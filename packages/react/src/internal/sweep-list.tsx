"use client";

import { type CSSProperties, type OlHTMLAttributes, useState } from "react";

/** What the lines of a jump take, however many they are. The mark of the last step comes after: 300 ms in all (STA-003). */
const SWEEP = 200;

/**
 * The list of `ProgressSteps`. A jump goes step by step, and always takes the same: here is when each one has its turn,
 * in CSS variables that the lines and the marks read with their own `--i`. Apart, so that the steps can still be drawn
 * on the server.
 */
export function SweepList({ at, style, ...rest }: { at: number } & OlHTMLAttributes<HTMLOListElement>) {
	const [trip, setTrip] = useState({ from: at, to: at });
	if (trip.to !== at) setTrip({ from: trip.to, to: at });
	const { from } = trip;
	const each = SWEEP / Math.max(1, Math.abs(at - from));
	const back = at < from;
	const turns = {
		"--each": `${each}ms`,
		"--turn": `${back ? -each : each}ms`,
		// Forward, a mark changes when its line starts, so when the one before is full; back, when its line is empty
		"--mark": `${(back ? from : -from) * each}ms`,
		"--line": `${(back ? from - 1 : -from) * each}ms`,
	} as CSSProperties;
	return <ol {...rest} style={{ ...turns, ...style }} />;
}
