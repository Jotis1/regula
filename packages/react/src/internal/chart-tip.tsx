"use client";

// The bubble that follows the pointer in the charts, with the value of each series.
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { BUBBLE } from "./bubble.js";
import { cx } from "./cx.js";
import { useIsoLayoutEffect } from "./use-width.js";

/** The mark and the bubble of what is looked at: they come in and leave with a fade, and slide between two places. */
export const GLIDE =
	"motion-safe:transition-[transform,opacity] motion-safe:duration-160 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)] motion-safe:starting:opacity-0";

/**
 * What is looked at, and when nothing is, the last thing that was, so that it can fade. `turn` changes each time that it
 * comes back: as a `key`, it comes in at its place and does not slide from the last one.
 */
export function useLinger(active: number | null) {
	const [look, setLook] = useState({ at: active, on: active !== null, turn: 0 });
	const on = active !== null;
	if (on !== look.on || (on && active !== look.at))
		setLook({ at: active ?? look.at, on, turn: look.turn + (on && !look.on ? 1 : 0) });
	return look;
}

export interface ChartTipRow {
	color: string;
	value: string;
	name?: string;
}

/**
 * It goes inside a `relative` box of `width` px: it is placed next to `x`, or on the other side if it does not fit,
 * without going outside.
 */
export function ChartTip({
	title,
	rows,
	total,
	x,
	y = 0,
	above,
	width,
	height,
	shown = true,
}: {
	title: string;
	rows: ChartTipRow[];
	/** Last line, set apart: the name of the total and its value. */
	total?: { name: string; value: string };
	x: number;
	y?: number;
	/** With `height`: where the bubble ends when it does not fit under `y`. */
	above?: number;
	width: number;
	height?: number;
	/** Without it, the bubble fades where it is. */
	shown?: boolean;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const placed = useRef(false);
	useIsoLayoutEffect(() => {
		const el = ref.current;
		if (!el || !shown) return;
		// It comes in at its place: from then on, it slides
		if (!placed.current) el.style.transitionProperty = "opacity";
		const w = el.offsetWidth;
		let left = x + 14;
		if (left + w > width) left = x - 14 - w;
		if (left < 0) left = Math.max(0, Math.min(width - w, x - w / 2));
		const over = above !== undefined && height !== undefined && y + el.offsetHeight > height;
		el.style.transform = `translate(${left}px, ${over ? Math.max(0, above - el.offsetHeight) : y}px)`;
		if (placed.current) return;
		placed.current = true;
		el.getBoundingClientRect();
		el.style.transitionProperty = "";
	});
	return (
		<div
			ref={ref}
			aria-hidden="true"
			data-chart-tip={shown ? "" : undefined}
			className={cx(
				BUBBLE,
				GLIDE,
				!shown && "opacity-0",
				"pointer-events-none absolute top-0 left-0 border border-secondary_alt px-3 py-2",
			)}
		>
			<span className="block text-tooltip-supporting-text">{title}</span>
			{rows.map((r, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: one row per series, in order
				<span key={i} className="mt-0.5 flex items-center gap-2">
					<span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: r.color }} />
					<span className="tabular-nums">{r.value}</span>
					<span className="min-w-0 truncate font-medium text-tooltip-supporting-text">
						{r.name}
					</span>
				</span>
			))}
			{total ? (
				<span className="mt-1 flex items-center gap-2 border-t border-current/15 pt-1 pl-4">
					<span className="tabular-nums">{total.value}</span>
					<span className="font-medium text-tooltip-supporting-text">{total.name}</span>
				</span>
			) : null}
		</div>
	);
}

/** What a chart without data says, over its place. */
export function NoData({ children }: { children: ReactNode }) {
	return (
		<div className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-tertiary">
			{children}
		</div>
	);
}

/** With a finger there is no "leaving": the bubble stays until there is a tap outside the chart. */
export function useTapOutside(ref: RefObject<HTMLElement | null>, active: boolean, onOutside: () => void) {
	const handler = useRef(onOutside);
	useEffect(() => {
		handler.current = onOutside;
	});
	useEffect(() => {
		if (!active) return;
		const down = (e: PointerEvent) => {
			if (!ref.current?.contains(e.target as Node)) handler.current();
		};
		document.addEventListener("pointerdown", down, true);
		return () => document.removeEventListener("pointerdown", down, true);
	}, [ref, active]);
}
