import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { PercentSign, Said } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { finite, STREAM_BAR, STREAM_ROOT, TABULAR } from "../internal/stream.js";
import { StreamNumber } from "../internal/stream-figure.js";
import { type Figure, tell } from "../internal/tell.js";
import { AnimatedNumber } from "./AnimatedNumber.js";

/** The texts that the component brings, to replace or translate them. */
export interface StreamGoalLabels {
	/** Footer when the goal is reached. @default "Meta conseguida. Toca poner otra." */
	done: string;
	/** Footer while it is not reached: it gets the figure with its unit ("716", "40 €"). */
	remaining: (missing: string) => string;
	/** Takes `level`, already written. @default "Nivel 2" */
	level: (level: string) => string;
}

export interface StreamGoalProps {
	/** Name of the goal; it also names the bar. */
	label: ReactNode;
	/** How much has been reached. */
	current: number;
	/** The target to reach. With 0, while it is not known, only `current` is shown. */
	goal: number;
	/** Icon before the name. */
	icon?: IconProp;
	/** Level reached, next to the name, for goals that go up by levels such as a hype train. */
	level?: number;
	/** It is added to the figures ("subs"). For money, `currency`. */
	unit?: string;
	/** ISO code of the currency of the figures, such as `EUR`: "50,30 €". Without `unit`. */
	currency?: string;
	/**
	 * Width, in px or as in CSS.
	 * @default 420
	 */
	width?: number | string;
	/** Replaces the texts of the footer (an addition to the guide). */
	labels?: Partial<StreamGoalLabels>;
	/**
	 * Language of the figures, such as `en-GB`. By default, the one of the nearest
	 * `RegulaMessages` and, without it, `es-ES`.
	 */
	locale?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Goal bar of the stream with the progress, what is left and the percentage, always in dark. */
export function StreamGoal({
	label,
	current,
	goal,
	icon,
	level,
	unit,
	currency,
	width,
	labels,
	locale,
	className,
}: StreamGoalProps) {
	const labelId = useId();
	const cur = finite(current) ?? 0;
	const max = Math.max(0, finite(goal) ?? 0);
	const pct = max ? Math.min(100, Math.max(0, (cur / max) * 100)) : 0;
	const figure = (n: number): Figure =>
		currency ? { figure: n, currency, locale } : { figure: n, unit, locale };
	const rank = { figure: finite(level) ?? 0, locale };
	return (
		<div
			className={cx(
				STREAM_ROOT,
				"max-w-full rounded-xl border border-secondary bg-primary_alt px-5 py-4",
				width == null && "w-[420px]",
				className,
			)}
			style={width == null ? undefined : { width }}
		>
			{/* With no room for a readable label beside it, the figure goes below */}
			<div className="flex flex-wrap items-baseline justify-between gap-x-4">
				<span className="flex min-w-0 grow basis-32 flex-wrap items-baseline gap-x-2 text-md font-semibold text-primary">
					{iconSlot(icon, 20, "flex-none self-center text-fg-brand-primary")}
					<span id={labelId} className="min-w-0 wrap-anywhere">
						{label}
					</span>
					{finite(level) != null ? (
						<span className="rounded-md bg-brand-solid px-1.5 text-sm text-white">
							{said(labels?.level?.(tell(rank)) ?? say("goalLevel", rank))}
						</span>
					) : null}
				</span>
				<span className={cx(TABULAR, "max-w-full flex-none text-sm text-tertiary")}>
					<b className="font-semibold text-primary">
						<StreamNumber value={cur} currency={currency} locale={locale} />
					</b>
					{max ? (
						<>
							{" / "}
							<Said text={figure(max)} />
						</>
					) : null}
				</span>
			</div>
			<div
				role="progressbar"
				aria-labelledby={labelId}
				aria-valuemin={0}
				aria-valuemax={max || 100}
				aria-valuenow={Math.min(Math.max(cur, 0), max)}
				className="mt-3 mb-2 h-3.5 overflow-hidden rounded-full bg-quaternary"
			>
				{/* It moves with its figure when `current` changes (card); with reduced motion, it jumps. */}
				<div
					className={cx("h-full rounded-[inherit] bg-brand-solid", STREAM_BAR)}
					style={{ width: `${pct}%` }}
				/>
			</div>
			<div className={cx(TABULAR, "flex justify-between gap-4 text-sm text-tertiary")}>
				<span>
					{!max
						? null
						: said(
								cur >= max
									? (labels?.done ?? say("goalDone"))
									: (labels?.remaining?.(tell(figure(max - cur))) ??
											say("goalRemaining", figure(max - cur))),
							)}
				</span>
				{max ? (
					<span>
						{/* 0.29 * 100 is 28.999999999999996 */}
						<AnimatedNumber value={Math.floor(pct + 1e-9)} />
						<PercentSign locale={locale} />
					</span>
				) : null}
			</div>
		</div>
	);
}
