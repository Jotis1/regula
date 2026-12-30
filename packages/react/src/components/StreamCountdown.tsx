"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { STREAM_ROOT, type StreamTime, secondsLeft, streamClock, TABULAR } from "../internal/stream.js";

/** The size of the digits. */
export type StreamCountdownSize = "md" | "lg" | "xl";

export interface StreamCountdownProps {
	/** Fixed duration in seconds. */
	seconds?: number;
	/** Target date; it wins over `seconds`. */
	target?: StreamTime;
	/** Fixed time: it freezes the count (tests and previews). */
	now?: StreamTime;
	/** Stops the count. */
	paused?: boolean;
	/**
	 * Called once when it gets to 0, to change the scene. Also if `target` had already passed when the page opened. Never
	 * with `now`.
	 */
	onEnd?: () => void;
	/**
	 * `md` 36px - `lg` 60px - `xl` 96px, or a number in px.
	 * @default "lg"
	 */
	size?: StreamCountdownSize | number;
	/** Label below; in practice, required if there are two counters on screen. */
	label?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// regula-ignore TYP-003: it goes over a video of 1920x1080, which is seen smaller
const SIZE: Record<StreamCountdownSize, string> = { md: "text-[36px]", lg: "text-[60px]", xl: "text-[96px]" };

/** Only for StreamScene: bigger label (`.jm-st-scene-main .jm-st-count-label` of the bundle). It is not public. */
interface CountdownSlots {
	/** Extra classes for the label. Only `StreamScene` uses it; it is not public. */
	labelClassName?: string;
}

/**
 * Logic of the count: every second it looks at what is left on the clock, down to 0, where it stays. It restarts if
 * `seconds`, `target` or `now` change; with `now` or `paused` it does not run.
 */
function useCountdown({ seconds, target, now, paused, onEnd }: StreamCountdownProps): number {
	// In milliseconds: a `Date` written in place is another object each time the page is painted
	const end = target != null ? new Date(target).getTime() : undefined;
	const fixed = now != null;
	const key = `${end ?? "s"}|${seconds ?? 0}|${fixed ? new Date(now).getTime() : "n"}`;
	const [state, setState] = useState(() => ({ key, left: secondsLeft({ seconds, target, now }) }));
	if (state.key !== key) setState({ key, left: secondsLeft({ seconds, target, now }) });
	const done = state.left === 0;
	const left = useRef(state.left);
	useEffect(() => {
		left.current = state.left;
	});
	useEffect(() => {
		if (paused || fixed || done) return;
		const until = end ?? Date.now() + left.current * 1000;
		const id = setInterval(() => setState({ key, left: secondsLeft({ target: until }) }), 1000);
		return () => clearInterval(id);
	}, [key, end, paused, fixed, done]);

	/** The count that has already said that it ended. */
	const ended = useRef<string>(undefined);
	const counts = Number.isFinite(end ?? seconds);
	useEffect(() => {
		if (!done) ended.current = undefined;
		else if (!paused && !fixed && counts && ended.current !== key) {
			ended.current = key;
			onEnd?.();
		}
	}, [key, done, paused, fixed, counts, onEnd]);
	return state.left;
}

/** Countdown in mm:ss (h:mm:ss if it is over an hour) that reaches 00:00 and stays there, always in dark. */
export function StreamCountdown(props: StreamCountdownProps) {
	return <CountdownView {...props} />;
}

/** The count with its internal slots; StreamScene uses it. */
export function CountdownView({
	size = "lg",
	label,
	className,
	labelClassName,
	...time
}: StreamCountdownProps & CountdownSlots) {
	const left = useCountdown(time);
	// React keeps the text of the server even if it is old: painted again as another element, it is the one of now
	const [here, setHere] = useState(false);
	useEffect(() => setHere(true), []);
	const custom = typeof size === "number";
	const style: CSSProperties | undefined = custom ? { fontSize: size } : undefined;
	return (
		// `aria-live="off"`: a screen reader does not read every tick; the value is there if it is looked up.
		<div
			role="timer"
			aria-live="off"
			className={cx(STREAM_ROOT, "inline-flex flex-col items-center gap-1", className)}
		>
			<span
				key={here ? "here" : "server"}
				// With `target` and without `now`, the server and the browser can be one second apart.
				suppressHydrationWarning
				className={cx(
					TABULAR,
					// The size before `leading-none`: tailwind-merge removes the line height that goes before a `text-*`.
					custom ? null : SIZE[size],
					"leading-none font-semibold tracking-[-0.02em] text-primary",
				)}
				style={style}
			>
				{streamClock(left)}
			</span>
			{label ? (
				<span className={cx("text-sm font-medium text-tertiary", labelClassName)}>{label}</span>
			) : null}
		</div>
	);
}
