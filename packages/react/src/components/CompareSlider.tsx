"use client";

import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useEffect, useState } from "react";
import { cx } from "../internal/cx.js";
import { useControllable } from "../internal/use-controllable.js";
import { Badge } from "./Badge.js";
import { useMessages } from "./RegulaMessages.js";

export interface CompareSliderProps {
	/** The layer below: what is seen on the left of the line. */
	before: ReactNode;
	/** The layer on top: what is seen on the right of the line. */
	after: ReactNode;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Text of the corner at the bottom left. @default "Antes" */
		before?: string;
		/** Text of the corner at the bottom right, also said with the value. @default "Después" */
		after?: string;
	};
	/** Position of the line, from 0 to 100 (controlled). */
	value?: number;
	/**
	 * Initial position of the line, from 0 to 100.
	 * @default 50
	 */
	defaultValue?: number;
	/** Called with the position of the divider, from 0 to 100, as it moves. */
	onChange?: (value: number) => void;
	/**
	 * Height of the box, in px.
	 * @default 320
	 */
	height?: number;
	/** The proportion of the box at any width, as in CSS: `"16 / 9"`. With it, `height` does not count. */
	ratio?: string;
	/** Name of the control for screen readers: what is compared. */
	label: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(n)));

// Key → how much the line moves (or where it jumps to). We calculate the value and not the browser: this way Page Up
// and Page Down are worth 10 in all of them and a test can check it.
const STEP: Record<string, number> = {
	ArrowRight: 1,
	ArrowUp: 1,
	ArrowLeft: -1,
	ArrowDown: -1,
	PageUp: 10,
	PageDown: -10,
};

// We leave the native control without a drawing and with a zero-width thumb: the line follows the pointer with no
// offset.
const RANGE =
	"peer absolute inset-0 z-10 m-0 h-full w-full cursor-ew-resize touch-pan-y appearance-none bg-transparent opacity-0 outline-none [&::-moz-range-thumb]:size-0 [&::-moz-range-thumb]:border-0 [&::-moz-range-track]:bg-transparent [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:size-0 [&::-webkit-slider-thumb]:appearance-none disabled:cursor-default";

/**
 * Two stacked layers and a line that divides them: `before` on the left and `after` on the right. The line moves with
 * the mouse, the finger and the keyboard (arrows, Page Up and Page Down by 10, Home and End). It is painted on the
 * server at `defaultValue`; without JavaScript it is seen, but it does not move.
 */
export function CompareSlider({
	before,
	after,
	labels,
	value,
	defaultValue = 50,
	onChange,
	height = 320,
	ratio,
	label,
	className,
}: CompareSliderProps) {
	const m = useMessages();
	const beforeLabel = labels?.before ?? m.compareBefore;
	const afterLabel = labels?.after ?? m.compareAfter;
	const [raw, set] = useControllable(value, defaultValue, onChange);
	const at = clamp(raw);
	// Without JavaScript the control cannot move anything: it is disabled until the client hydrates it
	const [ready, setReady] = useState(false);
	useEffect(() => setReady(true), []);

	const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		const next =
			e.key === "Home"
				? 0
				: e.key === "End"
					? 100
					: STEP[e.key] === undefined
						? null
						: at + (STEP[e.key] as number);
		if (next === null) return;
		e.preventDefault();
		const clamped = clamp(next);
		if (clamped !== at) set(clamped);
	};

	return (
		<div
			className={cx(
				"relative w-full select-none overflow-hidden rounded-xl bg-secondary font-body shadow-[inset_0_0_0_1px_var(--border-secondary)]",
				className,
			)}
			style={
				{
					height: ratio ? undefined : height,
					aspectRatio: ratio,
					"--compare-at": `${at}%`,
				} as CSSProperties
			}
		>
			{/* The one below is not read and does not take the focus: the one that counts for screen readers is the one on
			    top */}
			<div aria-hidden="true" inert className="absolute inset-0">
				{before}
			</div>
			<div className="absolute inset-0 [clip-path:inset(0_0_0_var(--compare-at))]">{after}</div>

			{/* It goes before the handle so that the handle paints its focus ring (`peer`) */}
			<input
				type="range"
				min={0}
				max={100}
				step={1}
				value={at}
				disabled={!ready}
				aria-label={label}
				aria-valuetext={`${at} % ${afterLabel}`}
				onChange={(e) => set(clamp(Number(e.target.value)))}
				onKeyDown={onKeyDown}
				className={RANGE}
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-y-0 left-[var(--compare-at)] z-[5] w-0.5 -translate-x-1/2 bg-fg-brand-primary"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute top-1/2 left-[var(--compare-at)] z-[5] flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-solid text-white shadow-lg peer-focus-visible:shadow-focus-ring"
			>
				<ChevronLeft className="-mr-1 size-4" aria-hidden="true" />
				<ChevronRight className="-ml-1 size-4" aria-hidden="true" />
			</span>

			<div className="pointer-events-none absolute inset-x-3 bottom-3 z-[6] flex items-end justify-between">
				<Badge variant="modern" color="gray" size="md">
					{beforeLabel}
				</Badge>
				<Badge variant="modern" color="gray" size="md">
					{afterLabel}
				</Badge>
			</div>
		</div>
	);
}
