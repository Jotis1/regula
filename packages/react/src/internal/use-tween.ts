"use client";

import { useEffect, useRef, useState } from "react";

/** Los números de un dibujo, por grupos: la escala, lo visible que está cada serie, los datos... */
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
 * Lleva los números de lo que se ve a `target` en 260 ms, frenando al final (STA-003). Un `target` nuevo parte de lo que
 * se ve en ese momento. No anima al cargar, salvo desde `initial`, ni con movimiento reducido, ni cuando cambia la cantidad de datos.
 */
export function useTween<T extends TweenValues>(target: T, initial?: T): T {
	const [shown, setShown] = useState<TweenValues>(target);
	const current = useRef<TweenValues>(initial ?? target);
	const key = JSON.stringify(target);

	// biome-ignore lint/correctness/useExhaustiveDependencies: `target` es un objeto nuevo en cada pintado; `key` dice si ha cambiado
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
