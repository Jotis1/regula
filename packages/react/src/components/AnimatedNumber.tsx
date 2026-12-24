"use client";

import { chartFormatter } from "../internal/chart.js";
import { TweenText } from "../internal/tween-text.js";
import { useMessages } from "./RegulaMessages.js";

export interface AnimatedNumberProps {
	/** El número. Al cambiar, la cifra va hasta él desde la que se ve. */
	value: number;
	/**
	 * Cómo se escribe: opciones de `Intl.NumberFormat`, como `{ style: "currency", currency: "EUR" }`, o una función. La
	 * función recibe también los valores intermedios, con todos sus decimales, y no puede venir de una página de servidor.
	 */
	format?: ((value: number) => string) | Intl.NumberFormatOptions;
}

const decimals = (v: number) => String(v).split(".")[1]?.length ?? 0;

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
