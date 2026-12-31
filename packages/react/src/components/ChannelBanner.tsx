// regula-ignore-all TYP-003: a canvas of 1200x480 that is scaled whole

import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Named } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { keyText, stableKeys, streamGrid, TABULAR } from "../internal/stream.js";
import { StreamStage } from "../internal/stream-stage.js";

/** A day of the schedule. */
export interface ChannelBannerSlot {
	/** The day of the week. */
	day: ReactNode;
	/** The time of day. */
	time: ReactNode;
}

export interface ChannelBannerProps {
	/**
	 * Name of the channel, the biggest text.
	 * @default "Tu canal"
	 */
	name?: ReactNode;
	/** A short line under the channel name. */
	tagline?: ReactNode;
	/**
	 * Small text over the name.
	 * @default "Directos en Twitch"
	 */
	eyebrow?: ReactNode;
	/** Schedule on the right, inside the safe area; no more than four rows. */
	schedule?: ChannelBannerSlot[];
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Name of the schedule for screen readers. @default "Horario de directos" */
		schedule?: string;
	};
	/**
	 * It measures `1200 × scale` (`scale={1}` to export it as it is). Without it, it fits the width of the container.
	 */
	scale?: number;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const GRID = streamGrid(80, "80% 90%");

/**
 * Profile banner of 1200×480, always dark. Twitch crops it on mobile and covers part of it with the avatar: all the
 * content stays 120px from each side (safe area). It is a server component: only the canvas, which measures, is a
 * client one.
 */
export function ChannelBanner({
	name,
	tagline,
	eyebrow,
	schedule,
	labels,
	scale,
	className,
}: ChannelBannerProps) {
	const keys = stableKeys(schedule ?? [], (r) => `${keyText(r.day)}|${keyText(r.time)}`);
	return (
		<StreamStage width={1200} height={480} scale={scale} className={className}>
			<div aria-hidden="true" className="pointer-events-none absolute inset-0" style={GRID} />
			<div className="absolute top-0 bottom-0 left-[120px] flex w-[560px] flex-col justify-center gap-3">
				<span className="text-xl leading-7 font-medium text-tertiary">
					{said(eyebrow ?? say("channelEyebrow"))}
				</span>
				<h2 className="m-0 font-display text-[96px] leading-[1.04] font-semibold tracking-[-0.02em] wrap-anywhere text-primary text-balance">
					{said(name ?? say("yourChannel"))}
				</h2>
				{tagline ? <p className="m-0 text-[28px] leading-10 text-tertiary">{tagline}</p> : null}
			</div>
			{schedule?.length ? (
				<Named
					as="ul"
					aria-label={labels?.schedule ?? say("streamSchedule")}
					className="absolute top-1/2 right-[120px] m-0 w-[300px] -translate-y-1/2 list-none overflow-hidden rounded-xl border-2 border-secondary bg-primary_alt p-0"
				>
					{schedule.map((r, i) => (
						<li
							key={keys[i]}
							className="flex justify-between gap-4 border-t border-secondary px-6 py-4 text-[24px] leading-8 text-tertiary first:border-t-0"
						>
							<span>{r.day}</span>
							<b className={cx(TABULAR, "font-semibold text-primary")}>{r.time}</b>
						</li>
					))}
				</Named>
			) : null}
		</StreamStage>
	);
}
