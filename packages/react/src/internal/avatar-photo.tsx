"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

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
	const img = useRef<HTMLImageElement>(null);
	const [failed, setFailed] = useState<string>();
	useEffect(() => {
		// It may have failed before React was here. `decode` and not `naturalWidth`: an SVG without a size has none
		const el = img.current;
		if (el?.complete && !el.naturalWidth) el.decode?.().catch(() => setFailed(src));
	}, [src]);
	if (failed === src)
		return (
			// The same name as the photo
			<span
				className="flex size-full items-center justify-center"
				{...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
			>
				{fallback}
			</span>
		);
	return <img ref={img} src={src} alt={alt} onError={() => setFailed(src)} className={className} />;
}
