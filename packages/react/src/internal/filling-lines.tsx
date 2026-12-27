"use client";

import { type ReactNode, useState } from "react";
import { cx } from "./cx.js";

/** What a jump takes, however many lines it goes over. */
const SWEEP = 260;

/**
 * The fill of each line of `PaginationDots` with `fillMs`. The ones already seen stay full. A jump goes over the lines
 * one after another, from where the first one was, and always takes the same.
 */
export function FillingLines({
	total,
	at,
	fillMs,
	paused,
	onFilled,
	children,
}: {
	total: number;
	/** The current line, from 1. */
	at: number;
	fillMs: number;
	paused: boolean;
	onFilled?: () => void;
	/** Draws a line with its fill inside. */
	children: (page: number, fill: ReactNode) => ReactNode;
}) {
	const [trip, setTrip] = useState({ from: at, to: at });
	if (trip.to !== at) setTrip({ from: trip.to, to: at });
	const { from } = trip;
	const back = at < from;
	// Back, the current one empties too, and then starts again
	const lines = Math.abs(at - from) + (back ? 1 : 0);
	const each = lines ? SWEEP / lines : 0;

	return Array.from({ length: total }, (_, i) => {
		const page = i + 1;
		const turn = back ? from - page : page - from;
		const swept = turn >= 0 && turn < lines;
		const current = page === at;
		return children(
			page,
			<span className="absolute inset-0 overflow-hidden rounded-full">
				<span
					data-fill={current || undefined}
					className={cx(
						"block size-full origin-left bg-brand-solid motion-safe:transition-[scale] motion-safe:ease-linear",
						page < at ? "scale-x-100" : "scale-x-0",
						current &&
							"animate-[regula-fill_linear_forwards] motion-reduce:[animation-delay:0s]!",
						current && paused && "[animation-play-state:paused]",
					)}
					style={{
						transitionDuration: swept ? `${each}ms` : "0ms",
						transitionDelay: swept ? `${turn * each}ms` : undefined,
						...(current && {
							animationDuration: `${fillMs}ms`,
							animationDelay: lines ? `${SWEEP}ms` : undefined,
						}),
					}}
					onAnimationEnd={current ? onFilled : undefined}
				/>
			</span>,
		);
	});
}
