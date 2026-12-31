import { VolumeMax } from "@untitledui/icons";
import type { ReactNode } from "react";
import { AvatarPhoto } from "../internal/avatar-photo.js";
import { cx } from "../internal/cx.js";
import { PHOTO } from "../internal/photo.js";
import { Named } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { STREAM_ROOT } from "../internal/stream.js";

/** The texts that the component brings, to replace or translate them. */
export interface NowPlayingLabels {
	/** Above the title, while it plays. @default "Suena ahora" */
	playing: string;
	/** Above the title, while it is paused. @default "En pausa" */
	paused: string;
	/** Name of the bar. @default "Progreso de la canción" */
	progress: string;
}

export interface NowPlayingProps {
	/** The title of the track. */
	title: ReactNode;
	/** The artist. */
	artist?: ReactNode;
	/** URL of the cover; without it, a volume icon. */
	cover?: string;
	/** From 0 to 1. Without it there is no bar. It moves when a new value arrives: it is not animated on its own. */
	progress?: number;
	/** Shows the track as paused. */
	paused?: boolean;
	/**
	 * Width, in px or as in CSS.
	 * @default 360
	 */
	width?: number | string;
	/** Replaces the texts (an extension of the guide). */
	labels?: Partial<NowPlayingLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** "Now playing" card with cover, title, artist and a thin progress line, always dark. */
export function NowPlaying({
	title,
	artist,
	cover,
	progress,
	paused,
	width,
	labels,
	className,
}: NowPlayingProps) {
	// `0 / 0`, before the length of the song is known, is not a number
	const pct = Number.isFinite(progress) ? Math.min(100, Math.max(0, (progress as number) * 100)) : null;
	return (
		<div
			className={cx(
				STREAM_ROOT,
				"relative flex max-w-full items-center gap-3 overflow-hidden rounded-xl border border-secondary bg-primary_alt p-3 pb-[15px]",
				width == null && "w-[360px]",
				className,
			)}
			style={width == null ? undefined : { width }}
		>
			<div
				className={cx(
					"inline-flex size-14 flex-none items-center justify-center overflow-hidden rounded-lg bg-tertiary text-fg-secondary",
					PHOTO,
				)}
			>
				{cover ? (
					<AvatarPhoto
						src={cover}
						className="size-full object-cover"
						fallback={<VolumeMax size={24} />}
					/>
				) : (
					<VolumeMax size={24} />
				)}
			</div>
			<div className="flex min-w-0 flex-col">
				<span className="block text-sm font-medium text-tertiary">
					{said(
						paused ? (labels?.paused ?? say("paused")) : (labels?.playing ?? say("nowPlaying")),
					)}
				</span>
				<span className="truncate text-md font-semibold text-primary">{title}</span>
				{artist ? <span className="truncate text-sm text-tertiary">{artist}</span> : null}
			</div>
			{pct != null ? (
				<Named
					as="div"
					role="progressbar"
					aria-label={labels?.progress ?? say("songProgress")}
					aria-valuemin={0}
					aria-valuemax={100}
					aria-valuenow={Math.round(pct)}
					className="absolute inset-x-0 bottom-0 h-[3px] bg-quaternary"
				>
					<div className="h-full bg-brand-solid" style={{ width: `${pct}%` }} />
				</Named>
			) : null}
		</div>
	);
}
