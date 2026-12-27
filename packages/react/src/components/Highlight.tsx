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
// The knob, with a white point in it
const KNOB =
	"absolute left-1/2 aspect-square w-[max(9px,0.3em)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_closest-side,var(--fg-white)_26%,var(--fg-brand-primary)_36%)]";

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

	useBeforePaint(() => {
		const el = text.current;
		if (was.current === active || !el || !start.current || !end.current) return;
		was.current = active;
		if (!el.animate || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
		// Where it was, also halfway through another trip
		const running = el.getAnimations()[0];
		const from = running ? Number.parseFloat(getComputedStyle(el).backgroundSize) : active ? 0 : 100;
		const to = active ? 100 : 0;
		for (const part of [el, start.current, end.current])
			for (const animation of part.getAnimations()) animation.cancel();

		const timing = { duration: MS, easing: EASE };
		// The browser shares out one strip of background among the lines, so it goes from one to the next by itself
		el.animate({ backgroundSize: [`${from}% 100%`, `${to}% 100%`] }, timing);
		start.current.animate({ opacity: [1, 1] }, timing);
		const oneLine = el.getClientRects().length === 1;
		const width = el.getBoundingClientRect().width;
		const at = (percent: number) => `${((percent - 100) / 100) * width}px`;
		if (oneLine) end.current.animate({ opacity: [1, 1], translate: [at(from), at(to)] }, timing);
		// With several lines the last handle does not travel: it comes when the strip is about to get there
		else if (active) end.current.animate({ opacity: [0, 0, 1], offset: [0, 0.4, 1] }, { duration: MS });
	}, [active]);

	return (
		<mark
			ref={text}
			className={cx(
				"bg-transparent bg-[linear-gradient(var(--utility-brand-200),var(--utility-brand-200))] bg-no-repeat",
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
