import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { PHOTO_FILL } from "../internal/photo.js";

export interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
	/** The image: an `<img>` with its `alt`, or the one of Next.js or Astro. It fills the place and is cropped. */
	children: ReactNode;
}

/**
 * Image of a card, from side to side. At the top or at the bottom it follows the corners of the card. It is 16:9:
 * `className="aspect-square"` changes it.
 */
export function CardImage({ className, children, ...props }: CardImageProps) {
	return (
		<div
			data-card-part="image"
			className={cx(
				"relative aspect-video w-full shrink-0 overflow-hidden bg-tertiary first:rounded-t-(--card-corner) last:rounded-b-(--card-corner)",
				PHOTO_FILL,
				className,
			)}
			{...props}
		>
			{children}
		</div>
	);
}
