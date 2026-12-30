"use client";

import { useEffect, useRef, useState } from "react";

/** The numbers of a drawing, by groups: the scale, how visible each series is, the data... */
export type TweenValues = Record<string, number[]>;

const DURATION = 260;

const sameShape = (a: TweenValues, b: TweenValues) => {
	const keys = Object.keys(b);
	return Object.keys(a).length === keys.length && keys.every((k) => a[k]?.length === b[k]?.length);
};

const mix = (from: TweenValues, to: TweenValues, t: number): TweenValues =>
	Object.fromEntries(
		Object.entries(to).map(([k, values]) => [
			k,
			values.map((v, i) => {
				const start = from[k]?.[i] ?? v;
				return start + (v - start) * t;
			}),
		]),
	);

/**
 * Takes the numbers of what is seen to `target` in 260 ms, slowing down at the end (STA-003). A new `target` starts
 * from what is seen at that moment. It does not animate on load, except from `initial`, nor with reduced motion, nor
 * when the amount of data changes.
 */
export function useTween<T extends TweenValues>(target: T, initial?: T): T {
	const [shown, setShown] = useState<TweenValues>(target);
	const current = useRef<TweenValues>(initial ?? target);
	const key = JSON.stringify(target);

	// biome-ignore lint/correctness/useExhaustiveDependencies: `target` is a new object on every render; `key` says if it changed
	useEffect(() => {
		const from = current.current;
		const set = (values: TweenValues) => {
			current.current = values;
			setShown(values);
		};
		if (JSON.stringify(from) === key) return;
		if (!sameShape(from, target) || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
			set(target);
			return;
		}
		const start = performance.now();
		let frame = 0;
		const step = (now: number) => {
			const p = Math.min(1, Math.max(0, (now - start) / DURATION));
			set(p === 1 ? target : mix(from, target, 1 - (1 - p) ** 3));
			if (p < 1) frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	}, [key]);

	return (sameShape(shown, target) ? shown : target) as T;
}
