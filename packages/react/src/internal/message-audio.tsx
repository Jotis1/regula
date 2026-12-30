"use client";

import { PauseCircle, Play } from "@untitledui/icons";
import { useRef, useState } from "react";
import { cx } from "./cx.js";
import { DynIcon } from "./icon.js";

// Fixed heights of the wave (the audio is not analyzed): the drawing of the Figma, from 0 to 1
const WAVE = [
	0.3, 0.5, 0.4, 0.7, 0.5, 0.9, 0.6, 0.4, 0.8, 1, 0.7, 0.5, 0.6, 0.9, 0.4, 0.3, 0.6, 0.8, 0.5, 0.7, 1, 0.6,
	0.4, 0.5, 0.8, 0.6, 0.3, 0.5, 0.7, 0.4,
];

/** Player of the `audio` type of `Message`: button, wave and duration. It goes apart, as an island, so that `Message` is still a server component. */
export function MessageAudioPlayer({
	src,
	duration,
	labels,
}: {
	src?: string;
	duration: string;
	labels: { play: string; pause: string; audio: string };
}) {
	const audio = useRef<HTMLAudioElement>(null);
	const [playing, setPlaying] = useState(false);
	const [progress, setProgress] = useState(0);
	return (
		<div className="flex items-center gap-3">
			{src ? (
				// biome-ignore lint/a11y/useMediaCaption: voice message; the transcript, if there is one, goes in the message itself
				<audio
					ref={audio}
					src={src}
					preload="none"
					onPlay={() => setPlaying(true)}
					onPause={() => setPlaying(false)}
					onEnded={() => {
						setPlaying(false);
						setProgress(0);
					}}
					onTimeUpdate={(e) => {
						const a = e.currentTarget;
						if (a.duration) setProgress(a.currentTime / a.duration);
					}}
					className="hidden"
				/>
			) : null}
			<button
				type="button"
				aria-label={playing ? labels.pause : labels.play}
				disabled={!src}
				onClick={() => {
					const a = audio.current;
					if (!a) return;
					// A refused play fires no `play` event: the button stays as it was
					if (a.paused) a.play().catch(() => {});
					else a.pause();
				}}
				className="inline-flex size-8 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-brand-solid text-fg-white hover:bg-brand-solid_hover focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-default"
			>
				<DynIcon
					icon={playing ? PauseCircle : Play}
					size={16}
					className={playing ? undefined : "translate-x-px"}
				/>
			</button>
			<span aria-hidden="true" className="flex h-8 min-w-0 flex-1 items-center gap-0.5">
				{WAVE.map((h, i) => (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: fixed bars of the wave
						key={i}
						className={cx(
							"w-0.5 flex-none rounded-full",
							i / WAVE.length < progress
								? "bg-fg-brand-primary"
								: "bg-fg-brand-secondary_alt opacity-60",
						)}
						style={{ height: `${Math.round(h * 100)}%` }}
					/>
				))}
			</span>
			<span className="flex-none text-sm text-tertiary">
				<span className="sr-only">{labels.audio}, </span>
				{duration}
			</span>
		</div>
	);
}
