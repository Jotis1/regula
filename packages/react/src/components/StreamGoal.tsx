import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import { formatNumber } from "../internal/format.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { STREAM_BAR, STREAM_ROOT, TABULAR } from "../internal/stream.js";
import { es } from "../messages/es.js";
import { AnimatedNumber } from "./AnimatedNumber.js";

/** The texts that the component brings, to replace or translate them. */
export interface StreamGoalLabels {
	/** Pie al llegar a la meta. @default "Meta conseguida. Toca poner otra." */
	done: string;
	/** Pie mientras falta: recibe la cifra con su unidad ("716", "40 €"). */
	remaining: (missing: string) => string;
	/** Takes `level`, already written. @default "Nivel 2" */
	level: (level: string) => string;
}

export interface StreamGoalProps {
	/** Nombre de la meta; también nombra la barra. */
	label: ReactNode;
	/** How much has been reached. */
	current: number;
	/** The target to reach. */
	goal: number;
	/** Icon before the name. */
	icon?: IconProp;
	/** Level reached, next to the name, for goals that go up by levels such as a hype train. */
	level?: number;
	/** Se añade a las cifras ("subs", "€"). */
	unit?: string;
	/**
	 * Width, in px or as in CSS.
	 * @default 420
	 */
	width?: number | string;
	/** Sustituye los textos del pie (ampliación sobre la guía). */
	labels?: Partial<StreamGoalLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Barra de meta del directo con el avance, lo que falta y el porcentaje, siempre en oscuro. */
export function StreamGoal({
	label,
	current,
	goal,
	icon,
	level,
	unit,
	width,
	labels,
	className,
}: StreamGoalProps) {
	const labelId = useId();
	const cur = current || 0;
	const max = goal > 0 ? goal : 1;
	const pct = Math.min(100, Math.max(0, (cur / max) * 100));
	const done = cur >= max;
	const u = unit ? ` ${unit}` : "";
	const t: StreamGoalLabels = {
		done: es.goalDone,
		remaining: es.goalRemaining,
		level: es.goalLevel,
		...labels,
	};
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
			<div className="flex items-baseline justify-between gap-4">
				<span className="flex min-w-0 flex-wrap items-baseline gap-x-2 text-md font-semibold text-primary">
					{iconSlot(icon, 20, "flex-none self-center text-fg-brand-primary")}
					<span id={labelId}>{label}</span>
					{level != null ? (
						<span className="rounded-md bg-brand-solid px-1.5 text-sm text-white">
							{t.level(formatNumber(level))}
						</span>
					) : null}
				</span>
				<span className={cx(TABULAR, "flex-none text-sm text-tertiary")}>
					<b className="font-semibold text-primary">
						<AnimatedNumber value={cur} />
					</b>
					{` / ${formatNumber(max)}${u}`}
				</span>
			</div>
			<div
				role="progressbar"
				aria-labelledby={labelId}
				aria-valuemin={0}
				aria-valuemax={max}
				aria-valuenow={Math.min(Math.max(cur, 0), max)}
				className="mt-3 mb-2 h-3.5 overflow-hidden rounded-full bg-quaternary"
			>
				{/* Va con su cifra cuando cambia `current` (ficha); con menos movimiento, salta. */}
				<div
					className={cx("h-full rounded-[inherit] bg-brand-solid", STREAM_BAR)}
					style={{ width: `${pct}%` }}
				/>
			</div>
			<div className={cx(TABULAR, "flex justify-between gap-4 text-sm text-tertiary")}>
				<span>{done ? t.done : t.remaining(`${formatNumber(max - cur)}${u}`)}</span>
				<span>
					<AnimatedNumber value={Math.floor(pct)} />
					{"\u00a0%"}
				</span>
			</div>
		</div>
	);
}
