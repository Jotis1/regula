"use client";

import { chartFormatter, decimals } from "../internal/chart.js";
import { TweenText } from "../internal/tween-text.js";
import { useMessages } from "./RegulaMessages.js";

export interface AnimatedNumberProps {
	/** The number. When it changes, the figure moves to it from the one on screen. */
	value: number;
	/**
	 * How it is written: `Intl.NumberFormat` options, such as `{ style: "currency", currency: "EUR" }`, or a function.
	 * The function also receives the values in between, with all their decimals, and it cannot come from a server page.
	 */
	format?: ((value: number) => string) | Intl.NumberFormatOptions;
}

/**
 * Cifra que pasa por los valores intermedios en 260 ms cuando cambia, para un `MetricCard` o cualquier texto. No se
 * mueve al cargar ni con movimiento reducido, y un lector de pantalla solo encuentra el valor final.
 */
export function AnimatedNumber({ value, format }: AnimatedNumberProps) {
	const { locale } = useMessages();
	const write = chartFormatter(format, locale);
	const options = typeof format === "function" ? undefined : format;
	// Los intermedios no enseñan más decimales que el valor final: un recuento de 3 a 90 no pasa por «41,378»
	const step = 10 ** Math.min(6, Math.max(decimals(value), options?.style === "percent" ? 2 : 0));
	return (
		<span>
			<TweenText
				value={value}
				text={(v, moving) =>
					write(moving && typeof format !== "function" ? Math.round(v * step) / step : v)
				}
			/>
		</span>
	);
}
