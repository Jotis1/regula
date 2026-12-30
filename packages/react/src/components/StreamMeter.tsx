import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import { STREAM_BAR, STREAM_ROOT, type StreamMotion, streamMotion } from "../internal/stream.js";

export interface StreamMeterProps {
	/** What it measures ("Fear level"); it also names the bar. */
	label: ReactNode;
	/** From 0 to 100; outside that range it is clamped, and `NaN` counts as 0. */
	value: number;
	/** Marks the meter as full with an indigo ring that fades in and out. */
	full?: boolean;
	/**
	 * Width, in px or as in CSS.
	 * @default 420
	 */
	width?: number | string;
	/** `enter` comes in in 250 ms; `exit` goes out in 200 ms. With reduced motion, only a fade. */
	motion?: StreamMotion;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const clamp = (n: number) => (Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : n === Infinity ? 100 : 0);

/** Barra de 0 a 100 sin cifras, para lo que el chat hace subir y bajar, siempre en oscuro. */
export function StreamMeter({ label, value, full = false, width, motion, className }: StreamMeterProps) {
	const labelId = useId();
	const v = clamp(value);
	return (
		<div
			className={cx(
				STREAM_ROOT,
				"relative max-w-full rounded-xl border border-secondary bg-primary_alt px-5 py-4",
				width == null && "w-[420px]",
				streamMotion(motion),
				className,
			)}
			style={width == null ? undefined : { width }}
		>
			{/* Lleno: un anillo aparte que solo cambia de opacidad, así que con menos movimiento es el mismo fundido. */}
			<span
				aria-hidden="true"
				data-full={full || undefined}
				className={cx(
					"pointer-events-none absolute -inset-px rounded-xl border border-brand ring-4 ring-brand transition-opacity duration-250",
					full ? "opacity-100" : "opacity-0",
				)}
			/>
			<span id={labelId} className="text-md font-semibold text-primary">
				{label}
			</span>
			{/* biome-ignore lint/a11y/useSemanticElements: <meter> no deja dar forma a la barra igual en todos los navegadores. */}
			<div
				role="meter"
				aria-labelledby={labelId}
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={Math.round(v)}
				className="mt-3 h-3.5 overflow-hidden rounded-full bg-quaternary"
			>
				<div
					className={cx("h-full rounded-full bg-brand-solid", STREAM_BAR)}
					style={{ width: `${v}%` }}
				/>
			</div>
		</div>
	);
}
