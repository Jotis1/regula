"use client";

import { type RefObject, useLayoutEffect, useRef } from "react";

/** Dónde se vio el indicador por última vez, para que el siguiente parta de ahí. */
export type LastIndicator = RefObject<{ rect: DOMRect; borderRadius: string } | null>;

/**
 * Lo que marca la opción elegida de una lista: va dentro de ella y, al elegir otra, se desliza desde donde se veía. La
 * lista guarda `last` y lleva `isolate`: el indicador pasa por debajo del texto de todas. No usa `SharedElement` de React
 * Aria porque llama a `getAnimations`, que no existe en jsdom, y rompería los tests de las apps.
 */
export function Indicator({
	last,
	className,
	on = true,
}: {
	last: LastIndicator;
	className: string;
	/** Si es el de la elegida, cuando todas las opciones llevan el suyo y el CSS enseña uno. */
	on?: boolean;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	useLayoutEffect(() => {
		const el = ref.current;
		if (!el || !on) return;
		const from = last.current;
		if (from && el.animate && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
			const to = el.getBoundingClientRect();
			// Sin tamaño, una de las dos listas está oculta: no hay desde dónde venir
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
