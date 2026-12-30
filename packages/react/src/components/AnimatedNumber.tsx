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
 * Figure that goes through the values in between in 260 ms when it changes, for a `MetricCard` or any text. It does not
 * move on load or with reduced motion, and a screen reader only finds the final value.
 */
export function AnimatedNumber({ value, format }: AnimatedNumberProps) {
	const { locale } = useMessages();
	const write = chartFormatter(format, locale);
	const options = typeof format === "function" ? undefined : format;
	// The ones in between show no more decimals than the final value: a count from 3 to 90 does not go through «41,378»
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
