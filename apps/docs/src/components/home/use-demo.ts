// Runs the demo of the home hero: one step every two seconds. Nothing plays by itself with Reduce Motion (STA-003,
// ACC), with the tab hidden or with the hero out of view.
import { type RefObject, useEffect, useRef, useState } from "react";
import { act, type DemoState, INITIAL, type StepId, WORDS } from "./demo";

const STEP_MS = 2000;
/** The pointer travels first, then the component changes. */
const ACT_MS = 900;
const KEY_MS = 110;

export interface Demo {
	state: DemoState;
	/** The step in progress, or `null` while nothing plays. */
	active: StepId | null;
}

/**
 * @param steps - The steps to loop over.
 * @param root - The element that has to be in view for the loop to run.
 * @param onStep - Called when a step starts and again right after its change, to place the pointer.
 */
export function useDemo(
	steps: readonly StepId[],
	root: RefObject<HTMLElement | null>,
	onStep?: (step: StepId, state: DemoState) => void,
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
		const apply = (next: DemoState, step: StepId) => {
			latest.current = next;
			setState(next);
			// After the paint, so the pointer follows what moved (the handle of the slider)
			requestAnimationFrame(() => placed.current?.(step, next));
		};
		const play = () => {
			const step = steps[index % steps.length] as StepId;
			const round = Math.floor(index / steps.length);
			setActive(step);
			placed.current?.(step, latest.current);
			later(ACT_MS, () => {
				if (step === "input") {
					const word = WORDS[round % WORDS.length] ?? "";
					for (let n = 0; n <= word.length; n++)
						later(n * KEY_MS, () => apply({ ...latest.current, typed: word.slice(0, n) }, step));
					return;
				}
				apply(act(latest.current, step, round), step);
				if (step === "button") later(700, () => apply({ ...latest.current, saving: false }, step));
			});
			later(STEP_MS, () => {
				index++;
				play();
			});
		};
		const sync = () => {
			stop();
			if (calm.matches || document.hidden || !inView) setActive(null);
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
	}, [steps, root]);

	return { state, active };
}
