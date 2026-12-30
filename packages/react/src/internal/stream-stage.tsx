"use client";

import { type CSSProperties, type ReactNode, useRef, useState } from "react";
import { cx } from "./cx.js";
import { STREAM_ROOT } from "./stream.js";
import { useIsoLayoutEffect } from "./use-width.js";

export interface StreamStageProps {
	/** Real size of the canvas in px (StreamScene 1920×1080, ChannelBanner 1200×480). */
	width: number;
	height: number;
	/** Fixed scale: it measures `width × scale`. Without it, it fits the width of the container. */
	scale?: number;
	className?: string;
	/** Classes of the inner canvas, which always measures `width × height`. */
	stageClassName?: string;
	children?: ReactNode;
}

/**
 * Canvas of a fixed size scaled with `transform` (`stFit` + `.jm-st-fit` / `.jm-st-stage` of the bundle).
 * The height of the container comes from `aspect-ratio`, so the gap is right from the first paint; the
 * content waits for the first measurement so as not to show at real size for an instant. With `scale` it measures
 * nothing.
 */
export function StreamStage({ width, height, scale, className, stageClassName, children }: StreamStageProps) {
	const ref = useRef<HTMLDivElement>(null);
	const [measured, setMeasured] = useState<number | null>(null);

	useIsoLayoutEffect(() => {
		if (scale) return;
		const el = ref.current;
		if (!el) return;
		const update = () => {
			if (el.clientWidth) setMeasured(el.clientWidth / width);
		};
		update();
		if (typeof ResizeObserver === "undefined") return;
		const ro = new ResizeObserver(update);
		ro.observe(el);
		return () => ro.disconnect();
	}, [scale, width]);

	const s = scale ?? measured;
	const outer: CSSProperties = scale
		? { width: width * scale, height: height * scale }
		: { width: "100%", aspectRatio: `${width} / ${height}` };

	return (
		<div
			ref={ref}
			className={cx(STREAM_ROOT, "relative overflow-hidden bg-primary", className)}
			style={outer}
		>
			<div
				className={cx(
					"absolute top-0 left-0 origin-top-left overflow-hidden bg-primary text-primary",
					s == null && "invisible",
					stageClassName,
				)}
				// `--stage-scale` lets a thin line keep at least one pixel of the screen (see `streamGrid`)
				style={
					s == null
						? { width, height }
						: ({ width, height, transform: `scale(${s})`, "--stage-scale": s } as CSSProperties)
				}
			>
				{children}
			</div>
		</div>
	);
}
