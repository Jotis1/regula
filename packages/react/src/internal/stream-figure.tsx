"use client";

import { cx } from "./cx.js";
import { formatNumber, streamMoney } from "./format.js";
import { useLocale } from "./said.js";
import { TweenText } from "./tween-text.js";
import { useTween } from "./use-tween.js";

export interface StreamFigureProps {
	value: number;
	/** The figure is money, in `currency`. */
	money?: boolean;
	currency?: string;
	locale?: string;
	/** Counts from zero when it appears, and not only when it changes. */
	enter?: boolean;
	className?: string;
}

/**
 * A figure of the stream that goes to its new value in 260 ms (design D7 of redesign-stream). Its final width is kept
 * from the start, so nothing around it moves. A screen reader finds the final value only, always in the same node: if it
 * changed at the end, a live region would read it twice.
 */
export function StreamFigure({ value, money, currency, locale: own, enter, className }: StreamFigureProps) {
	const locale = useLocale(own);
	const tween = useTween({ value: [value] }, enter ? { value: [0] } : undefined);
	const shown = tween.value[0] ?? value;
	const write = (v: number) =>
		money ? streamMoney(v, currency, locale) : formatNumber(v, undefined, locale);
	const final = write(value);
	return (
		<span className={cx("tabular-nums", className)}>
			<span
				aria-hidden="true"
				data-final={final}
				className="inline-grid justify-items-end whitespace-nowrap before:invisible before:col-start-1 before:row-start-1 before:content-[attr(data-final)]"
			>
				<span className="col-start-1 row-start-1">
					{shown === value ? final : write(Math.round(shown))}
				</span>
			</span>
			<span className="sr-only">{final}</span>
		</span>
	);
}

/** A figure in the middle of a text, written as the ones that do not move: in `currency` or on its own. */
export function StreamNumber({
	value,
	currency,
	locale: own,
}: {
	value: number;
	currency?: string;
	locale?: string;
}) {
	const locale = useLocale(own);
	const write = (v: number) =>
		currency ? streamMoney(v, currency, locale) : formatNumber(v, undefined, locale);
	return <TweenText value={value} text={(v, moving) => write(moving ? Math.round(v) : v)} />;
}
