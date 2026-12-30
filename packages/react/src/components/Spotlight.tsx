"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../internal/cx.js";

export type SpotlightPlacement = "top" | "bottom" | "left" | "right";

export interface SpotlightProps {
	/** Surrounds the content with the frame and shows the note. Without it, only the content is painted. */
	active?: boolean;
	/** What you want to say about this area: "Now in grey". It goes in a bubble next to the frame. */
	note?: ReactNode;
	/**
	 * Side of the content where the note comes out.
	 * @default "bottom"
	 */
	notePlacement?: SpotlightPlacement;
	/** The area being pointed out. */
	children: ReactNode;
}

// Whole classes, not composed: Tailwind only generates the ones it finds written. The frame is 8px from the content and
// the note another 8px from the frame.
const PLACEMENT: Record<SpotlightPlacement, string> = {
	top: "bottom-[calc(100%+16px)] left-1/2 -translate-x-1/2",
	bottom: "top-[calc(100%+16px)] left-1/2 -translate-x-1/2",
	left: "right-[calc(100%+16px)] top-1/2 -translate-y-1/2",
	right: "left-[calc(100%+16px)] top-1/2 -translate-y-1/2",
};

// A white square centered on each corner of the frame, like a selection in Figma
const HANDLE = "absolute size-2 border border-brand bg-fg-white";
const CORNERS = ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"];

// Drawn from its top left corner, like a selection, and the note when it is nearly whole: 300 ms in all (STA-003)
const DRAW = "motion-safe:animate-[regula-draw_220ms_cubic-bezier(.2,.7,.2,1)]";
const APPEAR =
	"starting:opacity-0 motion-safe:transition-opacity motion-safe:delay-180 motion-safe:duration-120";
// Asked for again while it leaves: it is whole, so it is not drawn from its corner
const BACK = "motion-safe:transition-opacity motion-safe:duration-160";
const LEAVE = "opacity-0 motion-safe:transition-opacity motion-safe:duration-160";

/** `still`: it was there from the start, so it is not drawn. `back`: it was leaving. `out`: it is leaving, and goes when it can no longer be seen. */
type Stage = "still" | "in" | "back" | "out" | null;

function useStage(active: boolean) {
	const ring = useRef<HTMLSpanElement>(null);
	const [stage, setStage] = useState<Stage>(active ? "still" : null);
	const next = active ? (stage === null ? "in" : stage === "out" ? "back" : stage) : stage && "out";
	if (next !== stage) setStage(next);
	useEffect(() => {
		if (stage !== "out") return;
		let stay = false;
		const leave = () => stay || setStage(null);
		const running = ring.current?.getAnimations?.() ?? [];
		if (running.length) Promise.allSettled(running.map((a) => a.finished)).then(leave);
		else leave();
		return () => {
			stay = true;
		};
	}, [stage]);
	return { ring, stage: next };
}

/**
 * Points out an area: with `active` it surrounds it with a selection frame and shows its note, linked to the content as
 * its description and announced when it becomes active. Without `active` it only renders the content. The frame is
 * drawn from one corner and the note comes out afterwards; with reduced motion, everything is immediate. It is a single
 * area; it has no darkened background and no chained steps.
 */
export function Spotlight({ active = false, note, notePlacement = "bottom", children }: SpotlightProps) {
	const noteId = useId();
	const { ring, stage } = useStage(active);
	const withNote = active && note !== undefined && note !== null && note !== false;
	// What it said last, while it leaves: the app may empty the note at the same time
	const said = useRef(note);
	if (active) said.current = note;
	const shown = active ? note : said.current;

	return (
		<div className="relative w-fit" aria-describedby={withNote ? noteId : undefined}>
			{children}
			{stage ? (
				<span
					ref={ring}
					aria-hidden="true"
					data-spotlight-ring
					className={cx(
						"pointer-events-none absolute -inset-2 border border-brand",
						stage === "in" && DRAW,
						stage === "back" && BACK,
						stage === "out" && LEAVE,
					)}
				>
					{CORNERS.map((corner) => (
						<span key={corner} className={cx(HANDLE, corner)} />
					))}
				</span>
			) : null}
			{stage && shown !== undefined && shown !== null && shown !== false ? (
				<div
					id={noteId}
					role="status"
					aria-live="polite"
					aria-hidden={stage === "out" || undefined}
					data-spotlight-note={notePlacement}
					className={cx(
						"pointer-events-none absolute z-20 w-max max-w-[320px] rounded-lg bg-primary_alt px-3 py-2 font-body text-xs font-semibold text-secondary shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)]",
						PLACEMENT[notePlacement],
						stage === "in" && APPEAR,
						stage === "back" && BACK,
						stage === "out" && LEAVE,
					)}
				>
					{shown}
				</div>
			) : null}
		</div>
	);
}
