import { Clock, Eye } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { PlatformMark, type StreamPlatform } from "../internal/platform.js";
import { finite, STREAM_ROOT, TABULAR } from "../internal/stream.js";
import { StreamFigure } from "../internal/stream-figure.js";
import { es } from "../messages/es.js";

export type StreamStatusValue = "live" | "offline" | "rerun";

/** The texts that the component brings, to replace or translate them. */
export interface StreamStatusLabels {
	/** The channel is live. @default "En directo" */
	live: string;
	/** What is on was recorded. @default "Reemisión" */
	rerun: string;
	/** The channel is not live. @default "Sin directo" */
	offline: string;
	/** Tras la cifra, solo para lectores de pantalla. @default "espectadores" */
	viewers: string;
	/** Tras el tiempo en emisión, solo para lectores de pantalla. @default "en emisión" */
	uptime: string;
}

export interface StreamStatusProps {
	/**
	 * State of the stream.
	 * @default "live"
	 */
	status?: StreamStatusValue;
	/**
	 * Espectadores; solo en `live`. Quítalo si no quieres exponer la cifra. By platform, `{ twitch: 842, youtube: 516 }`,
	 * it shows the sum and, next to it, each one with its logo.
	 */
	viewers?: number | Partial<Record<StreamPlatform, number>>;
	/** Tiempo en emisión como texto ("2:14:05"); solo en `live`. */
	uptime?: string;
	/** The game or category being streamed. */
	category?: ReactNode;
	/** Sustituye los textos (ampliación sobre la guía). */
	labels?: Partial<StreamStatusLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Nunca rojo para "en directo": en el sistema el rojo es error. El punto va siempre junto a la palabra.
const DOT: Record<StreamStatusValue, string> = {
	live: "bg-fg-success-secondary",
	rerun: "bg-fg-warning-secondary",
	offline: "bg-fg-quaternary",
};

/** Píldora de estado del canal (en directo, reemisión o sin directo), siempre en oscuro. */
export function StreamStatus({
	status = "live",
	viewers,
	uptime,
	category,
	labels,
	className,
}: StreamStatusProps) {
	const t: StreamStatusLabels = {
		live: es.streamLive,
		rerun: es.streamRerun,
		offline: es.streamOffline,
		viewers: es.viewers,
		uptime: es.onAir,
		...labels,
	};
	const live = status === "live";
	const each = typeof viewers === "object" && viewers !== null ? Object.entries(viewers) : [];
	const total =
		typeof viewers === "number"
			? finite(viewers)
			: viewers && each.reduce((sum, [, n]) => sum + (finite(n) ?? 0), 0);
	const split = live && each.length > 1;
	const meta = cx(TABULAR, "inline-flex min-w-0 items-center gap-1.5");
	return (
		<div
			className={cx(
				STREAM_ROOT,
				// It may need several lines, and a pill of two lines looks wrong
				"inline-flex w-fit max-w-full flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-secondary bg-primary_alt px-4 py-2 text-sm font-medium text-secondary",
				className,
			)}
		>
			{/* Only the word: the figures change every second, and each change would be read out */}
			<span role="status" className="inline-flex items-center gap-2 font-semibold text-primary">
				<span
					aria-hidden="true"
					className={cx("inline-block size-2 flex-none rounded-full", DOT[status])}
				/>
				{t[status]}
			</span>
			{live && total != null ? (
				<span className={meta}>
					<Eye size={16} className="text-fg-tertiary" />
					<StreamFigure value={total} />
					<span className="sr-only"> {t.viewers}</span>
				</span>
			) : null}
			{split
				? each.map(([platform, n]) => (
						<span key={platform} className={cx(meta, "text-primary")}>
							<PlatformMark platform={platform as StreamPlatform} />
							<StreamFigure value={finite(n) ?? 0} className="text-tertiary" />
						</span>
					))
				: null}
			{live && uptime ? (
				<span className={meta}>
					<Clock size={16} className="text-fg-tertiary" />
					{uptime}
					<span className="sr-only"> {t.uptime}</span>
				</span>
			) : null}
			{category ? <span className={cx(meta, "wrap-anywhere")}>{category}</span> : null}
		</div>
	);
}
