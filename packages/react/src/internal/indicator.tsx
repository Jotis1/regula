"use client";

import { type RefObject, useLayoutEffect, useRef } from "react";

/** Where the indicator was last seen, so that the next one starts from there. */
export type LastIndicator = RefObject<{ rect: DOMRect; borderRadius: string } | null>;

/**
 * What marks the chosen option of a list: it goes inside it and, when another is chosen, it slides from where it was
 * seen. The list keeps `last` and has `isolate`: the indicator goes under the text of all of them. It does not use
 * React Aria's `SharedElement` because that calls `getAnimations`, which does not exist in jsdom, and it would break
 * the tests of the apps.
 */
export function Indicator({
	last,
	className,
	on = true,
}: {
	last: LastIndicator;
	className: string;
	/** Whether it is the one of the chosen option, when all the options have their own and the CSS shows one. */
	on?: boolean;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	useLayoutEffect(() => {
		const el = ref.current;
		if (!el || !on) return;
		const from = last.current;
		if (from && el.animate && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
			const to = el.getBoundingClientRect();
			// Without a size, one of the two lists is hidden: there is nowhere to come from
			if (from.rect.width && to.width)
				el.animate(
					{
						translate: [`${from.rect.left - to.left}px ${from.rect.top - to.top}px`, "0px 0px"],
						width: [`${from.rect.width}px`, `${to.width}px`],
						height: [`${from.rect.height}px`, `${to.height}px`],
						borderRadius: [from.borderRadius, getComputedStyle(el).borderRadius],
					},
					{ duration: 200, easing: "cubic-bezier(.2,.7,.2,1)" },
				);
		}
		return () => {
			last.current = {
				rect: el.getBoundingClientRect(),
				borderRadius: getComputedStyle(el).borderRadius,
			};
		};
	}, [last, on]);
	return <span ref={ref} aria-hidden="true" className={className} />;
}
