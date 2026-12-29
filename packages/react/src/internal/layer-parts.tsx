"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "./cx.js";
import { useLayerFooter } from "./layer-footer.js";
import { useIsoLayoutEffect } from "./use-width.js";

/**
 * The buttons of a Modal or a Slideout: in a row, or one per line with the last one on top when they do not fit. CSS
 * alone cannot give them the whole width only once they wrap, so it looks at where they landed.
 */
export function LayerActions({ className, children }: { className?: string; children: ReactNode }) {
	const ref = useRef<HTMLDivElement>(null);
	useLayerFooter(ref);
	useIsoLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		const place = () => {
			delete el.dataset.stacked;
			const items = [...el.children] as HTMLElement[];
			const wrapped = items.some((item) => item.offsetTop !== items[0]?.offsetTop);
			if (wrapped || items.some((item) => item.offsetWidth > el.clientWidth)) el.dataset.stacked = "";
		};
		place();
		if (typeof ResizeObserver === "undefined") return;
		const ro = new ResizeObserver(place);
		ro.observe(el);
		return () => ro.disconnect();
	});
	return (
		<div
			ref={ref}
			className={cx(
				"flex flex-wrap-reverse gap-3 data-stacked:[&>*]:flex-[1_1_100%] data-stacked:[&>*]:h-auto data-stacked:[&>*]:whitespace-normal",
				className,
			)}
		>
			{children}
		</div>
	);
}

/** The part of a Modal or a Slideout that scrolls. When it does, the keyboard can reach it, also in Safari. */
export function LayerBody({
	labelledBy,
	className,
	children,
}: {
	/** Id of the title of the layer, which also names this part. */
	labelledBy: string;
	className: string;
	children: ReactNode;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [scrolls, setScrolls] = useState(false);
	// On every render: what it holds may be other elements
	useEffect(() => {
		const el = ref.current;
		if (!el || typeof ResizeObserver === "undefined") return;
		const ro = new ResizeObserver(() => setScrolls(el.scrollHeight > el.clientHeight));
		ro.observe(el);
		for (const child of el.children) ro.observe(child);
		return () => ro.disconnect();
	});
	return (
		<div
			ref={ref}
			{...(scrolls ? { role: "group", "aria-labelledby": labelledBy, tabIndex: 0 } : undefined)}
			className={cx(
				"overflow-y-auto focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none",
				className,
			)}
		>
			{children}
		</div>
	);
}
