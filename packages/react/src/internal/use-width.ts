"use client";

import { type RefObject, useLayoutEffect, useState } from "react";

// En servidor useLayoutEffect avisa; allí no hay nada que medir.
export const useIsoLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;

/** El ancho real del elemento, y si ya hay JavaScript en marcha. Hasta la primera medida, el ancho es `initial`. */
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
