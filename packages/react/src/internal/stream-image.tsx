"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useImageFailed } from "./avatar-photo.js";

/** An image that comes from the platform, or `fallback` when it does not load. */
export function StreamImage({
	still,
	fallback,
	alt = "",
	...img
}: ComponentPropsWithoutRef<"img"> & {
	src: string;
	/** Image that does not move, for people who ask for less motion. */
	still?: string;
	/** What is seen without the image. */
	fallback: ReactNode;
}) {
	const { ref, failed, onError } = useImageFailed(img.src);
	if (failed) return fallback;
	const image = <img {...img} ref={ref} alt={alt} onError={onError} />;
	if (!still) return image;
	return (
		<picture>
			<source media="(prefers-reduced-motion: reduce)" srcSet={still} />
			{image}
		</picture>
	);
}
