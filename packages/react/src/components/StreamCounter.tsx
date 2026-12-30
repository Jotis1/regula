import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { STREAM_ROOT, type StreamMotion, streamMotion, TABULAR } from "../internal/stream.js";
import { AnimatedNumber } from "./AnimatedNumber.js";

/** Something that is counted. */
export interface StreamCounterItem {
	/** What the counter measures. */
	label: ReactNode;
	/** Whole number, 0 or more; any other value is painted as 0. */
	value: number;
}

export interface StreamCounterProps {
	/** One or two counters; from the third on, they are not painted. */
	items: StreamCounterItem[];
	/** Without it, the card is as wide as its content. */
	width?: number | string;
	/** Entrance and exit of the card: `enter` in 250 ms, `exit` in 200 ms. With reduced motion, only a fade. */
	motion?: StreamMotion;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Claves fijas de los dos huecos: el orden no cambia. */
const SLOTS = ["first", "second"] as const;
const MAX_ITEMS = SLOTS.length;

const safe = (n: number) => (Number.isInteger(n) && n >= 0 ? n : 0);

/** Contadores del directo («Muertes 37 - Sustos 12») en una fila, siempre en oscuro. */
export function StreamCounter({ items, width, motion, className }: StreamCounterProps) {
	return (
		<dl
			className={cx(
				STREAM_ROOT,
				"m-0 inline-flex max-w-full items-center gap-6 rounded-xl border border-secondary bg-primary_alt px-5 py-3",
				streamMotion(motion),
				className,
			)}
			style={width == null ? undefined : { width }}
		>
			{items.slice(0, MAX_ITEMS).map((it, i) => {
				const value = safe(it.value);
				return (
					<div
						key={SLOTS[i]}
						className={cx(
							"flex min-w-0 items-baseline gap-2",
							i > 0 && "border-l border-secondary pl-6",
						)}
					>
						<dt className="truncate text-md font-medium text-tertiary">{it.label}</dt>
						<dd className={cx(TABULAR, "m-0 text-display-xs font-semibold text-primary")}>
							<AnimatedNumber value={value} />
						</dd>
					</div>
				);
			})}
		</dl>
	);
}
