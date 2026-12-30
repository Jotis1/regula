// Runs the demo of the home hero: one step every two seconds, or a bit more if it leaves a result to look at. Nothing plays by itself with Reduce Motion, once
// paused (STA-007), with the tab hidden or with the hero out of view.
import { type RefObject, useEffect, useRef, useState } from "react";
import { act, type DemoState, INITIAL, type StepId, saved, wordOf } from "./demo";

const STEP_MS = 2000;
const RESULT_STEP_MS = 2800;
/** The pointer travels first, then the component changes. */
const ACT_MS = 900;
const KEY_MS = 110;
const SAVE_MS = 700;
const DRAG_MS = 500;
const DRAG_FRAME_MS = 25;

export interface Demo {
	state: DemoState;
	/** The step in progress, or `null` while nothing plays. */
	active: StepId | null;
}

/**
 * @param steps - The steps to loop over.
 * @param words - What the search types, one word per loop. Always the same list.
 * @param root - The element that has to be in view for the loop to run.
 * @param paused - Whether the visitor has stopped it.
 * @param onStep - Called when a step starts, to place the pointer, and while it drags the slider, to keep up with it.
 */
export function useDemo(
	steps: readonly StepId[],
	words: readonly string[],
	root: RefObject<HTMLElement | null>,
	paused: boolean,
	onStep?: (step: StepId, state: DemoState, dragging: boolean) => void,
): Demo {
	const [state, setState] = useState(INITIAL);
	const [active, setActive] = useState<StepId | null>(null);
	const latest = useRef(state);
	latest.current = state;
	const placed = useRef(onStep);
	placed.current = onStep;

	useEffect(() => {
		const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
		let timers: number[] = [];
		let inView = false;
		let index = 0;
		const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
		const stop = () => {
			for (const t of timers) window.clearTimeout(t);
			timers = [];
		};
		const apply = (next: DemoState) => {
			latest.current = next;
			setState(next);
		};
		const drag = () => {
			const from = latest.current.slider;
			const to = act(latest.current, "slider").slider;
			const frames = DRAG_MS / DRAG_FRAME_MS;
			for (let n = 1; n <= frames; n++)
				later(n * DRAG_FRAME_MS, () => {
					const slider = Math.round(from + ((to - from) * n) / frames);
					apply({ ...latest.current, slider });
					// After the paint, so the pointer goes where the handle is
					requestAnimationFrame(() => placed.current?.("slider", latest.current, true));
				});
		};
		const play = () => {
			const step = steps[index % steps.length] as StepId;
			const word = wordOf(words, Math.floor(index / steps.length));
			setActive(step);
			apply({ ...latest.current, result: null });
			placed.current?.(step, latest.current, false);
			later(ACT_MS, () => {
				if (step === "input") {
					for (let n = 0; n <= word.length; n++)
						later(n * KEY_MS, () => apply({ ...latest.current, typed: word.slice(0, n) }));
					return;
				}
				if (step === "slider") return drag();
				apply(act(latest.current, step));
				if (step === "button") later(SAVE_MS, () => apply(saved(latest.current)));
			});
			later(step === "toggle" || step === "button" ? RESULT_STEP_MS : STEP_MS, () => {
				index++;
				play();
			});
		};
		const sync = () => {
			stop();
			if (paused || calm.matches || document.hidden || !inView) setActive(null);
			else later(600, play);
		};
		const seen = new IntersectionObserver(([entry]) => {
			inView = entry?.isIntersecting ?? false;
			sync();
		});
		if (root.current) seen.observe(root.current);
		calm.addEventListener("change", sync);
		document.addEventListener("visibilitychange", sync);
		return () => {
			stop();
			seen.disconnect();
			calm.removeEventListener("change", sync);
			document.removeEventListener("visibilitychange", sync);
		};
	}, [steps, words, root, paused]);

	return { state, active };
}
