import { Clock, Eye } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { PlatformMark, type StreamPlatform } from "../internal/platform.js";
import { said, say } from "../internal/say.js";
import { finite, STREAM_ROOT, TABULAR } from "../internal/stream.js";
import { StreamFigure } from "../internal/stream-figure.js";

export type StreamStatusValue = "live" | "offline" | "rerun";

/** The texts that the component brings, to replace or translate them. */
export interface StreamStatusLabels {
	/** The channel is live. @default "En directo" */
	live: string;
	/** What is on was recorded. @default "Reemisión" */
	rerun: string;
	/** The channel is not live. @default "Sin directo" */
	offline: string;
	/** After the figure, only for screen readers. @default "espectadores" */
	viewers: string;
	/** After the time on air, only for screen readers. @default "en emisión" */
	uptime: string;
}

export interface StreamStatusProps {
	/**
	 * State of the stream.
	 * @default "live"
	 */
	status?: StreamStatusValue;
	/**
	 * Viewers; only in `live`. Leave it out if you do not want to show the figure. By platform, `{ twitch: 842,
	 * youtube: 516 }`, it shows the sum and, next to it, each one with its logo.
	 */
	viewers?: number | Partial<Record<StreamPlatform, number>>;
	/** Time on air as text ("2:14:05"); only in `live`. */
	uptime?: string;
	/** The game or category being streamed. */
	category?: ReactNode;
	/** Replaces the texts (an extension of the guide). */
	labels?: Partial<StreamStatusLabels>;
	/**
	 * Language of the figures, such as `en-GB`. By default, the one of the nearest
	 * `RegulaMessages` and, without it, `es-ES`.
	 */
	locale?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Never red for "live": in the system red means error. The dot always goes next to the word.
const WORDS = { live: "streamLive", rerun: "streamRerun", offline: "streamOffline" } as const;

const DOT: Record<StreamStatusValue, string> = {
	live: "bg-fg-success-secondary",
	rerun: "bg-fg-warning-secondary",
	offline: "bg-fg-quaternary",
};

/** Status pill of the channel (live, rerun or offline), always in dark. */
export function StreamStatus({
	status = "live",
	viewers,
	uptime,
	category,
	labels,
	locale,
	className,
}: StreamStatusProps) {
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
				{said(labels?.[status] ?? say(WORDS[status]))}
			</span>
			{live && total != null ? (
				<span className={meta}>
					<Eye size={16} className="text-fg-tertiary" />
					<StreamFigure value={total} locale={locale} />
					<span className="sr-only"> {said(labels?.viewers ?? say("viewers"))}</span>
				</span>
			) : null}
			{split
				? each.map(([platform, n]) => (
						<span key={platform} className={cx(meta, "text-primary")}>
							<PlatformMark platform={platform as StreamPlatform} />
							<StreamFigure value={finite(n) ?? 0} locale={locale} className="text-tertiary" />
						</span>
					))
				: null}
			{live && uptime ? (
				<span className={meta}>
					<Clock size={16} className="text-fg-tertiary" />
					{uptime}
					<span className="sr-only"> {said(labels?.uptime ?? say("onAir"))}</span>
				</span>
			) : null}
			{category ? <span className={cx(meta, "wrap-anywhere")}>{category}</span> : null}
		</div>
	);
}
