"use client";

// La burbuja que sigue al puntero en las gráficas, con el valor de cada serie.
import { type ReactNode, type RefObject, useEffect, useRef } from "react";
import { BUBBLE } from "./bubble.js";
import { cx } from "./cx.js";
import { useIsoLayoutEffect } from "./use-width.js";

export interface ChartTipRow {
	color: string;
	value: string;
	name?: string;
}

/** Va dentro de una caja `relative` de `width` px: se pone al lado de `x`, o al otro si no cabe, sin salirse. */
export function ChartTip({
	title,
	rows,
	total,
	x,
	y = 0,
	above,
	width,
	height,
}: {
	title: string;
	rows: ChartTipRow[];
	/** Última línea, separada: el nombre del total y su valor. */
	total?: { name: string; value: string };
	x: number;
	y?: number;
	/** With `height`: where the bubble ends when it does not fit under `y`. */
	above?: number;
	width: number;
	height?: number;
}) {
	const ref = useRef<HTMLDivElement>(null);
	useIsoLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		const w = el.offsetWidth;
		let left = x + 14;
		if (left + w > width) left = x - 14 - w;
		if (left < 0) left = Math.max(0, Math.min(width - w, x - w / 2));
		const over = above !== undefined && height !== undefined && y + el.offsetHeight > height;
		el.style.transform = `translate(${left}px, ${over ? Math.max(0, above - el.offsetHeight) : y}px)`;
	});
	return (
		<div
			ref={ref}
			aria-hidden="true"
			data-chart-tip=""
			className={cx(
				BUBBLE,
				"pointer-events-none absolute top-0 left-0 border border-secondary_alt px-3 py-2",
			)}
		>
			<span className="block text-tooltip-supporting-text">{title}</span>
			{rows.map((r, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: una fila por serie, en orden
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

/** Con el dedo no hay un «salir»: la burbuja se queda hasta que se toca fuera de la gráfica. */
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
