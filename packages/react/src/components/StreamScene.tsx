// regula-ignore-all TYP-003: a canvas of 1920x1080 that is scaled whole

import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { said, say } from "../internal/say.js";
import { type StreamTime, streamGrid } from "../internal/stream.js";
import { StreamStage } from "../internal/stream-stage.js";
import { CountdownView } from "./StreamCountdown.js";

export type StreamSceneType = "starting" | "brb" | "ending" | "offline";

/** A fact of the scene: a name and its value. */
export interface StreamSceneFact {
	/** What it is, such as "Próximo directo". */
	label: ReactNode;
	/** The fact itself, such as "Jueves a las 22:00". */
	value: ReactNode;
}

export interface StreamSceneProps {
	/**
	 * Which moment of the stream it is: it gives the title, the texts and the badge.
	 * - `starting`: the stream is about to start. It can have a countdown.
	 * - `brb`: a break: the streamer comes back soon. It can have a countdown.
	 * - `ending`: the goodbye, when the stream ends.
	 * - `offline`: there is no stream now.
	 * @default "starting"
	 */
	type?: StreamSceneType;
	/** Headline in Bricolage at 152px, or 104px with `aside`; no more than 24 characters. */
	title?: ReactNode;
	/**
	 * Heading level of the headline. It only changes the tag, not the look: use another one when the scene goes inside
	 * a page that already has its `<h1>`.
	 * @default 1
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** `false` hides it. */
	subtitle?: ReactNode | false;
	/** Text of the status badge. */
	badge?: ReactNode;
	/** Countdown in seconds (only in `starting` and `brb`). */
	seconds?: number;
	/** Target date of the countdown (only in `starting` and `brb`). */
	target?: StreamTime;
	/** Fixed time for the countdown (tests). */
	now?: StreamTime;
	/** Called once when the countdown gets to 0, to change the scene. See `StreamCountdown`. */
	onEnd?: () => void;
	/** Stops the countdown. */
	paused?: boolean;
	/** Text shown under the countdown. */
	countdownLabel?: ReactNode;
	/**
	 * Name of the channel, at the bottom.
	 * @default "Tu canal"
	 */
	channel?: ReactNode;
	/** Middle line of the footer, such as the next date. A single piece of schedule information. */
	next?: ReactNode;
	/**
	 * Address of the channel, at the bottom.
	 * @default "twitch.tv/tucanal"
	 */
	handle?: ReactNode;
	/**
	 * Goes on the right, 640 px wide and as high as it fits, with the title and the countdown on the left. A chat:
	 * `<ChatBox size="lg" width="100%" height="100%" />`.
	 */
	aside?: ReactNode;
	/** Up to three facts at the bottom, in place of `channel`, `next` and `handle`. */
	facts?: StreamSceneFact[];
	/**
	 * Width of the logical canvas; the height is always 1080. For 3440×1440, `width={2580}` with `scale={4/3}`. A whole
	 * number of at least 1920; any other value is treated as 1920.
	 * @default 1920
	 */
	width?: number;
	/**
	 * It measures `width × scale`. Without it, it adjusts to the width of the container (in OBS, at 1920, it is 1:1).
	 */
	scale?: number;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const GRID = streamGrid(96, "70% 65%");
const BASE_WIDTH = 1920;
const SCENES = ["starting", "brb", "ending", "offline"];

/** The requested width if it is an integer of at least 1920; if not, 1920. */
function canvasWidth(width: number | undefined): number {
	return Number.isInteger(width) && (width as number) >= BASE_WIDTH ? (width as number) : BASE_WIDTH;
}

/**
 * Scene of 1920×1080 (or wider, with `width`) for the moments without a game (starting, break, ending, offline), always
 * in dark. It is a server component: only the canvas (which measures its container when there is no `scale`) and the
 * countdown are client ones.
 */
export function StreamScene({
	type = "starting",
	title,
	subtitle,
	badge,
	seconds,
	target,
	now,
	paused,
	onEnd,
	countdownLabel,
	channel,
	next,
	handle,
	aside,
	facts,
	width,
	scale,
	headingLevel = 1,
	className,
}: StreamSceneProps) {
	const Heading = `h${headingLevel}` as "h1";
	const scene = SCENES.includes(type) ? type : "starting";
	const countdown = (type === "starting" || type === "brb") && (seconds != null || target != null);
	const shownFacts = facts?.slice(0, 3) ?? [];
	const beside = aside != null && aside !== false;
	return (
		<StreamStage width={canvasWidth(width)} height={1080} scale={scale} className={className}>
			<div aria-hidden="true" className="pointer-events-none absolute inset-0" style={GRID} />
			{beside ? (
				<div
					className={cx(
						"absolute top-20 right-20 w-[640px]",
						shownFacts.length ? "bottom-60" : "bottom-36",
					)}
				>
					{aside}
				</div>
			) : null}
			<div
				className={cx(
					"absolute flex flex-col justify-center gap-8",
					beside
						? "top-20 right-[784px] left-20 items-start text-left"
						: "inset-x-0 top-0 items-center px-[240px] text-center",
					shownFacts.length ? "bottom-60" : beside ? "bottom-36" : "bottom-32",
				)}
			>
				<span className="inline-flex h-14 items-center gap-3.5 rounded-full border-2 border-primary bg-primary_alt px-7 text-[28px] leading-9 font-medium text-secondary">
					<span
						aria-hidden="true"
						className="inline-block size-3.5 flex-none rounded-full bg-fg-brand-primary"
					/>
					{said(badge ?? say(`streamScene.${scene}.badge`))}
				</span>
				<Heading
					className={cx(
						"m-0 max-w-full font-display font-semibold tracking-[-0.02em] wrap-anywhere text-primary text-balance",
						// The line height goes with the size: on its own before it, `cx` drops it
						beside ? "text-[104px]/[1.04]" : "text-[152px]/[1.04]",
					)}
				>
					{said(title ?? say(`streamScene.${scene}.title`))}
				</Heading>
				{subtitle !== false ? (
					<p className="m-0 max-w-[1040px] text-[40px] leading-14 wrap-anywhere text-tertiary">
						{said(subtitle ?? say(`streamScene.${scene}.sub`))}
					</p>
				) : null}
				{countdown ? (
					<CountdownView
						seconds={seconds}
						target={target}
						now={now}
						paused={paused}
						onEnd={onEnd}
						size={176}
						label={countdownLabel}
						className={cx("mt-4 gap-2", beside && "items-start")}
						labelClassName="text-[28px] leading-9"
					/>
				) : null}
			</div>
			{shownFacts.length ? (
				<dl className="absolute inset-x-20 bottom-14 m-0 flex gap-12 border-t-2 border-secondary pt-8 text-[28px] leading-10">
					{shownFacts.map((f, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: three fixed places
						<div key={i} className="min-w-0 flex-1">
							<dt className="truncate font-medium text-tertiary">{f.label}</dt>
							<dd className="m-0 truncate font-semibold text-primary">{f.value}</dd>
						</div>
					))}
				</dl>
			) : (
				<div className="absolute right-20 bottom-14 left-20 flex items-center justify-between gap-10 text-[28px] leading-9 font-medium text-tertiary">
					<span className="font-display font-semibold text-primary">
						{said(channel ?? say("yourChannel"))}
					</span>
					{next ? <span>{next}</span> : null}
					<span>{said(handle ?? say("channelHandle"))}</span>
				</div>
			)}
		</StreamStage>
	);
}
