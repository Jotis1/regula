import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";

export interface ScaledPreviewProps {
	/** The real width of the content, in px: it is painted at this width and then scaled down. */
	width: number;
	/**
	 * The box that the preview takes up, `[width, height]` in px. What goes over it is cut off. Without it, it fills
	 * its container and shrinks with it: it is what goes inside a mockup.
	 */
	box?: [number, number];
	/**
	 * The real height of the content, in px. With it, the automatic scale also makes sure that the height is not
	 * exceeded; without it, it only looks at the width. Without `box`, it gives the height if the container does not
	 * have one.
	 */
	contentHeight?: number;
	/**
	 * The scale. Without it, the largest one at which the content fits in the box (`box[0] / width`, or less if there
	 * is a `contentHeight`). Without `box`, the one of the width of the container.
	 */
	scale?: number;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** What is shown, scaled down. */
	children: ReactNode;
}

/** The scale at which the content fits in the box, never over 1: it shrinks, it does not enlarge. */
function scaleToFit(width: number, [boxWidth, boxHeight]: [number, number], contentHeight?: number): number {
	const byWidth = boxWidth / width;
	const byHeight = contentHeight ? boxHeight / contentHeight : Number.POSITIVE_INFINITY;
	return Math.min(byWidth, byHeight, 1);
}

/**
 * Paints a piece at its real width and shrinks it to fit in a box: the preview of something 1920px wide, like a Stream
 * scene, in a box of 360. The calculation measures nothing, so it is painted on the server, without JavaScript. The
 * content is still the real one (with its text and its links): if it is only a sample, wrap it in a container with
 * `aria-hidden` and `inert`.
 */
export function ScaledPreview({ width, box, contentHeight, scale, className, children }: ScaledPreviewProps) {
	// The tangent of the angle is how CSS divides two lengths: the width of the container by the real one
	const factor =
		scale ?? (box ? scaleToFit(width, box, contentHeight) : `min(1, tan(atan2(100cqw, ${width}px)))`);
	// The height of the container wins over the ratio, that is only for one without a height
	const size = box
		? { width: box[0], height: box[1] }
		: contentHeight && { aspectRatio: `${width} / ${contentHeight}`, maxHeight: contentHeight };
	return (
		<div
			className={cx("relative overflow-clip", !box && "@container size-full", className)}
			style={size || undefined}
		>
			<div className="origin-top-left" style={{ width, transform: `scale(${factor})` }}>
				{children}
			</div>
		</div>
	);
}
