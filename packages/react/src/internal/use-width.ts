"use client";

import { type RefObject, useLayoutEffect, useState } from "react";

// On the server useLayoutEffect warns; there is nothing to measure there.
export const useIsoLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;

/** The real width of the element, and whether JavaScript is running. Until the first measurement, it is `initial`. */
export function useWidth(ref: RefObject<HTMLElement | null>, initial: number) {
	const [width, setWidth] = useState(0);
	const [ready, setReady] = useState(false);
	useIsoLayoutEffect(() => {
		setReady(true);
		const el = ref.current;
		if (!el) return;
		const update = () => setWidth(el.clientWidth);
		update();
		if (typeof ResizeObserver === "undefined") return;
		const ro = new ResizeObserver(update);
		ro.observe(el);
		return () => ro.disconnect();
	}, [ref]);
	return { width: width || initial, ready };
}
