"use client";

import { type ReactNode, useEffect, useLayoutEffect, useRef } from "react";
import { cx } from "../internal/cx.js";

export interface HighlightProps {
	/** The words that stand out: a few, a headline or several lines. */
	children: ReactNode;
	/**
	 * Marked. When it turns on, the selection goes from the first letter to the last; when it turns off, back.
	 * @default true
	 */
	active?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const MS = 300;
const EASE = "cubic-bezier(.2,.7,.2,1)";

// It holds the room between the bar and the letter, always, so that nothing moves when the text is marked. The word
// joiner keeps it on the line of its word, and is not copied.
const EDGE = "relative inline select-none before:content-['\\2060']";
const BAR = "absolute inset-y-0 w-[max(2px,0.07em)] bg-fg-brand-primary";
// White with the border in the brand color, like the squares of `Spotlight`
const KNOB =
	"absolute left-1/2 box-border aspect-square w-[max(8px,0.24em)] -translate-x-1/2 rounded-full border-[max(2px,0.06em)] border-solid border-(--fg-brand-primary) bg-fg-white";

// On the server there is no layout to read
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Text that stands out inside a sentence as if somebody had selected it, with a handle up at its start and another down
 * at its end. It is decoration on a `<mark>`: the handles are not read nor copied.
 */
export function Highlight({ children, active = true, className }: HighlightProps) {
	const text = useRef<HTMLElement>(null);
	const start = useRef<HTMLSpanElement>(null);
	const end = useRef<HTMLSpanElement>(null);
	const was = useRef(active);
	const trip = useRef<Animation[]>([]);

	useBeforePaint(() => {
		const el = text.current;
		if (was.current === active || !el || !start.current || !end.current) return;
		was.current = active;
		if (!el.animate || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
		// Where it was, also halfway through another trip. Its own animations only: the color of the text has one too
		const moving = trip.current.some((animation) => animation.playState === "running");
		const from = moving ? Number.parseFloat(getComputedStyle(el).backgroundSize) : active ? 0 : 100;
		const to = active ? 100 : 0;
		const bars = [start.current, end.current].map((bar) => ({
			bar,
			seen: moving ? Number(getComputedStyle(bar).opacity) : active ? 0 : 1,
		}));
		for (const animation of trip.current) animation.cancel();

		const timing = { duration: MS, easing: EASE };
		const oneLine = el.getClientRects().length === 1;
		const width = el.getBoundingClientRect().width;
		const at = (percent: number) => `${((percent - 100) / 100) * width}px`;
		// The browser shares out one strip of background among the lines, so it goes from one to the next by itself
		trip.current = [el.animate({ backgroundSize: [`${from}% 100%`, `${to}% 100%`] }, timing)];
		if (oneLine) trip.current.push(end.current.animate({ translate: [at(from), at(to)] }, timing));
		// The handles come at the start, and fade on the way back so that they are not cut off. With several lines the
		// last one does not travel: it comes when the strip is about to get there, and leaves first.
		for (const { bar, seen } of bars) {
			const early = bar === start.current || oneLine;
			const middle = early ? (active ? 1 : seen) : 0;
			trip.current.push(
				bar.animate({ opacity: [seen, middle, to / 100], offset: [0, 0.4, 1] }, { duration: MS }),
			);
		}
	}, [active]);

	return (
		<mark
			ref={text}
			className={cx(
				"bg-transparent wrap-break-word motion-safe:transition-[color] motion-safe:duration-300 bg-[linear-gradient(var(--utility-brand-200),var(--utility-brand-200))] bg-no-repeat",
				active ? "bg-size-[100%_100%] text-primary" : "bg-size-[0%_100%] text-inherit",
				className,
			)}
		>
			<span aria-hidden="true" className={cx(EDGE, "pr-[0.17em]")}>
				<span ref={start} className={cx(BAR, "left-0", !active && "opacity-0")}>
					<span className={cx(KNOB, "bottom-[calc(100%-1px)]")} />
				</span>
			</span>
			{children}
			<span aria-hidden="true" className={cx(EDGE, "pl-[0.17em]")}>
				<span ref={end} className={cx(BAR, "right-0", !active && "opacity-0")}>
					<span className={cx(KNOB, "top-[calc(100%-1px)]")} />
				</span>
			</span>
		</mark>
	);
}
