"use client";

import { type RefObject, useEffect, useSyncExternalStore } from "react";

/** Marks the panel of a layer that is over the page, not a preview inside it. */
export const LAYER_PANEL = "data-layer-panel";

// The footers of the layers that are open, the last one on top
let footers: HTMLElement[] = [];
const listeners = new Set<() => void>();
const change = (next: HTMLElement[]) => {
	footers = next;
	for (const listener of listeners) listener();
};
const subscribe = (listener: () => void) => {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
};

/** Tells the notices where the buttons of an open layer are. `ref` is the row of buttons, inside its footer. */
export function useLayerFooter(ref: RefObject<HTMLElement | null>) {
	useEffect(() => {
		const footer = ref.current?.parentElement;
		if (!footer?.closest(`[${LAYER_PANEL}]`)) return;
		change([...footers, footer]);
		return () => change(footers.filter((f) => f !== footer));
	}, [ref]);
}

/** Where it is on the page, without the movement it may be coming in with. */
const box = (el: HTMLElement) => {
	let left = 0;
	let top = 0;
	for (let e: Element | null = el; e instanceof HTMLElement; e = e.offsetParent) {
		left += e.offsetLeft;
		top += e.offsetTop;
	}
	return { left, top, right: left + el.offsetWidth, bottom: top + el.offsetHeight };
};

/** Height of the header of a layer, with its X. */
const HEADER = 72;

/** Lifts the region of the notices over the footer of the open layer, when it would cover it. */
export function useAboveLayerFooter(region: RefObject<HTMLElement | null>) {
	const footer = useSyncExternalStore(
		subscribe,
		() => footers.at(-1),
		() => undefined,
	);
	useEffect(() => {
		const el = region.current;
		if (!el || !footer) return;
		const place = () => {
			const f = box(footer);
			const r = box(el);
			const covers =
				f.left < r.right && f.right > r.left && f.bottom > window.innerHeight - el.offsetHeight;
			el.style.bottom = covers ? `${window.innerHeight - f.top}px` : "";
			const panel = footer.closest<HTMLElement>(`[${LAYER_PANEL}]`);
			el.style.maxHeight = covers && panel ? `${f.top - box(panel).top - HEADER}px` : "";
		};
		place();
		const ro = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(place);
		ro?.observe(footer);
		ro?.observe(el);
		window.addEventListener("resize", place);
		return () => {
			ro?.disconnect();
			window.removeEventListener("resize", place);
			el.style.bottom = "";
			el.style.maxHeight = "";
		};
	}, [footer, region]);
}
