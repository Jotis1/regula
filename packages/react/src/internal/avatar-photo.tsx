"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/** Whether an image has failed, also if it did before React was here. */
export function useImageFailed(src: string) {
	const ref = useRef<HTMLImageElement>(null);
	const [failed, setFailed] = useState<string>();
	useEffect(() => {
		// `decode` and not `naturalWidth`: an SVG without a size has none
		const el = ref.current;
		if (el?.complete && !el.naturalWidth) el.decode?.().catch(() => setFailed(src));
		// With another image it is forgotten: the network may be back when this one returns
		return () => setFailed(undefined);
	}, [src]);
	return { ref, failed: failed === src, onError: () => setFailed(src) };
}

/**
 * The photo of a person, or `fallback` when it does not load. A piece of its own because only the browser knows: `Avatar`
 * is still valid in a server component.
 */
export function AvatarPhoto({
	src,
	alt = "",
	className,
	fallback,
}: {
	src: string;
	alt?: string;
	className?: string;
	/** What is seen without a photo. */
	fallback: ReactNode;
}) {
	const { ref, failed, onError } = useImageFailed(src);
	if (failed)
		return (
			// The same name as the photo
			<span
				className="flex size-full items-center justify-center"
				{...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
			>
				{fallback}
			</span>
		);
	return <img ref={ref} src={src} alt={alt} onError={onError} className={className} />;
}
