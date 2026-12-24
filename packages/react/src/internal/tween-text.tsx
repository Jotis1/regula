"use client";

import { useTween } from "./use-tween.js";

/**
 * Un número que pasa por los valores intermedios al cambiar. Mientras se mueve, lo que se ve queda oculto para los
 * lectores, que solo encuentran el valor final.
 */
export function TweenText({ value, text }: { value: number; text: (v: number, moving: boolean) => string }) {
	const shown = useTween({ value: [value] }).value[0] ?? value;
	const final = text(value, false);
	// Desde o hacia algo que no es un número no hay valores intermedios
	if (shown === value || !Number.isFinite(shown)) return final;
	return (
		<>
			<span aria-hidden="true">{text(shown, true)}</span>
			<span className="sr-only">{final}</span>
		</>
	);
}

/** El porcentaje de `ProgressBar` y `ProgressCircle`: entero mientras se mueve. */
export function Percent({ value }: { value: number }) {
	return <TweenText value={value} text={(v, moving) => `${moving ? Math.round(v) : v}%`} />;
}
