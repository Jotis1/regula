"use client";

import {
	Maximize01,
	MessageTextSquare01,
	Minimize01,
	PauseCircle,
	Play,
	VolumeMax,
	VolumeX,
} from "@untitledui/icons";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { DynIcon } from "../internal/icon.js";
import { useMessages } from "./RegulaMessages.js";

/** The texts that the component brings, to replace or translate them. */
export interface VideoPlayerLabels {
	/** Accessible name of the play button. */
	play: string;
	/** Accessible name of the pause button. */
	pause: string;
	/** Accessible name of the progress slider. */
	seek: string;
	/** Accessible name of the button that mutes the sound. */
	mute: string;
	/** Accessible name of the button that turns the sound on. */
	unmute: string;
	/** Accessible name of the full screen button. */
	fullscreen: string;
	/** Accessible name of the same button in full screen, where it goes back. */
	exitFullscreen: string;
	/** Texto de la posición para lectores de pantalla: "1:05 de 4:12". */
	position: (current: string, total: string) => string;
	/** Nombre del control de volumen (`size="lg"`). */
	volume: string;
	/** Nombre del botón de velocidad (`size="lg"`). */
	speed: string;
	/** Name of the subtitles button. With several `tracks`, the one that shows goes after it. */
	captions: string;
	/** Instead of the play button, when the video does not load. */
	error: string;
}

/** Some subtitles, in a WebVTT file. */
export interface VideoPlayerTrack {
	/** Address of the `.vtt` file, on the same site as the page. */
	src: string;
	/** Language of the subtitles: `es`, `en`... */
	lang: string;
	/** What it is called: «Español». */
	label: string;
}

export type VideoPlayerSize = "sm" | "md" | "lg";

export interface VideoPlayerProps {
	/** Fichero de vídeo. Sin él, el reproductor es una maqueta (con `poster` y `duration`). */
	src?: string;
	/** Imagen antes de reproducir. */
	poster?: string;
	/** Subtitles. They start hidden, and their button goes from one to the next and to none. */
	tracks?: VideoPlayerTrack[];
	/** Duración en segundos cuando no hay `src`. */
	duration?: number;
	/**
	 * Tamaño del Figma (nodo `9264:576771`), que cambia los controles y la barra de acciones:
	 * - `sm`: barra de 4px de relleno con reproducir, volumen y pantalla completa, sin barra de progreso;
	 * - `md`: reproducir, tiempo, progreso con el tiempo que queda, volumen y pantalla completa;
	 * - `lg`: como `md`, con control de volumen deslizante y velocidad.
	 *
	 * Sin `size`, el reproductor de siempre (barra con tiempo y posición, a 16:9 y a todo el ancho).
	 */
	size?: VideoPlayerSize;
	/** Textos de los controles (ampliación sobre la guía). */
	labels?: Partial<VideoPlayerLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Inline styles, merged with the component's own. */
	style?: CSSProperties;
}

/** `252` → `04:12`, como el Figma de los tamaños. */
const clock2 = (s: number) => {
	const t = Math.max(0, Math.floor(s || 0));
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

const SPEEDS = [1, 1.25, 1.5, 2, 0.5];
/** How long the controls stay without being used while it plays. */
const IDLE_MS = 3000;

// Barra de acciones de cada tamaño: relleno, hueco entre botones y radio del reproductor (Figma 9264:576771)
const BAR: Record<VideoPlayerSize, string> = {
	sm: "gap-0.5 px-1 pt-6 pb-1",
	md: "gap-0.5 px-5 pt-10 pb-4",
	lg: "gap-1 px-4 pt-12 pb-6 @md:px-8",
};
const RADIUS: Record<VideoPlayerSize, string> = { sm: "rounded-lg", md: "rounded-lg", lg: "rounded-xl" };

/** `252` → `4:12`. */
const clock = (s: number) => {
	const t = Math.max(0, Math.floor(s || 0));
	return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

// Controles en blanco y negro fijos: van sobre el vídeo, no sobre la interfaz (excepción de la ficha).
const FOCUS = "focus-visible:shadow-focus-ring focus-visible:outline-none";
const BTN = cx(
	"inline-flex cursor-pointer rounded-md border-0 bg-transparent p-1.5 text-[#ffffff] transition-colors duration-100 hover:bg-[#ffffff33]",
	FOCUS,
);
// Botón de los tamaños del Figma: 8px de relleno y icono de 16
const SBTN = BTN.replace("p-1.5", "p-2");
const THUMB =
	"[&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#ffffff]";

/** Reproductor de vídeo 16:9 con botón central, barra de controles, tiempo, volumen y pantalla completa. */
export function VideoPlayer({
	src,
	poster,
	tracks,
	duration = 0,
	size,
	labels,
	className,
	style,
}: VideoPlayerProps) {
	const m = useMessages();
	const l = { ...m.videoPlayer, ...labels };
	const video = useRef<HTMLVideoElement>(null);
	const wrap = useRef<HTMLDivElement>(null);
	const [playing, setPlaying] = useState(false);
	const [time, setTime] = useState(0);
	const [total, setTotal] = useState(duration);
	const [muted, setMuted] = useState(false);
	const [volume, setVolume] = useState(1);
	const [speedIndex, setSpeedIndex] = useState(0);
	const speed = SPEEDS[speedIndex] ?? 1;
	const [full, setFull] = useState(false);
	// Also leaves with Escape or from the browser, so the state is read from the document
	useEffect(() => {
		const read = () => setFull(!!wrap.current && document.fullscreenElement === wrap.current);
		document.addEventListener("fullscreenchange", read);
		return () => document.removeEventListener("fullscreenchange", read);
	}, []);
	const [failed, setFailed] = useState(false);
	const [track, setTrack] = useState(-1);
	/** The subtitles of this moment. */
	const [cue, setCue] = useState("");
	const [idle, setIdle] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	/** The touch that brought the controls back does nothing else. */
	const woke = useRef(false);

	const readDuration = (v: HTMLVideoElement) =>
		setTotal(Number.isFinite(v.duration) ? v.duration : duration);
	// With server HTML, the video may have loaded, or failed, before React listens
	// biome-ignore lint/correctness/useExhaustiveDependencies: only what happened before the first render
	useEffect(() => {
		const v = video.current;
		if (!v) return;
		if (v.readyState >= 1) readDuration(v);
		if (v.error) setFailed(true);
	}, []);

	useEffect(() => {
		const list = Array.from(video.current?.textTracks ?? []);
		// Read here and not painted by the browser, which would put them under the controls
		list.forEach((t, i) => {
			t.mode = i === track ? "hidden" : "disabled";
		});
		const shown = list[track];
		const read = () =>
			setCue(
				Array.from(shown?.activeCues ?? [], (c) => (c as VTTCue).getCueAsHTML().textContent).join(
					"\n",
				),
			);
		read();
		shown?.addEventListener("cuechange", read);
		return () => shown?.removeEventListener("cuechange", read);
	}, [track]);

	const wake = () => {
		setIdle(false);
		clearTimeout(timer.current);
		if (playing) timer.current = setTimeout(() => setIdle(true), IDLE_MS);
	};
	// biome-ignore lint/correctness/useExhaustiveDependencies: it starts to count when it plays, and shows them when it stops
	useEffect(() => {
		wake();
		return () => clearTimeout(timer.current);
	}, [playing]);

	// A refused request leaves everything as it was
	const toggleFull = () => {
		const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
		if (full) document.exitFullscreen().catch(() => {});
		else if (wrap.current?.requestFullscreen) wrap.current.requestFullscreen().catch(() => {});
		else {
			// iPhone only lets the video itself go full screen, and throws if it has not loaded yet
			try {
				v?.webkitEnterFullscreen?.();
				// There only the system paints the subtitles
				const t = v?.textTracks?.[track];
				if (!t) return;
				t.mode = "showing";
				v?.addEventListener(
					"webkitendfullscreen",
					() => {
						t.mode = "hidden";
					},
					{ once: true },
				);
			} catch {}
		}
	};

	const seek = (n: number) => {
		setTime(n);
		if (video.current) video.current.currentTime = n;
	};
	const toggleMute = () => {
		// With the volume at 0 it would go on without a sound
		const loud = muted && volume === 0 ? 0.5 : volume;
		if (video.current) {
			video.current.volume = loud;
			video.current.muted = !muted;
		}
		setVolume(loud);
		setMuted(!muted);
	};
	const nextSpeed = () => {
		const i = (speedIndex + 1) % SPEEDS.length;
		setSpeedIndex(i);
		if (video.current) video.current.playbackRate = SPEEDS[i] ?? 1;
	};

	const toggle = () => {
		const v = video.current;
		if (!v) setPlaying((p) => !p);
		// A refused play (autoplay policy, bad source) fires no `play` event: the button stays as it was
		else if (v.paused) v.play().catch(() => {});
		else v.pause();
	};

	const captions = (cls: string, icon: number) =>
		src && tracks?.length ? (
			<button
				type="button"
				className={cx(cls, "aria-pressed:bg-[#ffffff33]")}
				aria-pressed={track >= 0}
				aria-label={
					tracks.length > 1 && tracks[track] ? `${l.captions}: ${tracks[track].label}` : l.captions
				}
				onClick={() => setTrack(track + 1 < tracks.length ? track + 1 : -1)}
			>
				<DynIcon icon={MessageTextSquare01} size={icon} />
			</button>
		) : null;
	/** Hidden, they stay in the order of Tab, and show when the focus gets to one. */
	const bar = cx(
		"transition-opacity duration-200 motion-reduce:transition-none",
		idle &&
			"pointer-events-none opacity-0 has-focus-visible:pointer-events-auto has-focus-visible:opacity-100",
	);

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: it only looks at whether someone is there; what is pressed are the buttons
		<div
			ref={wrap}
			onPointerMove={wake}
			onKeyDown={wake}
			onPointerDown={(e) => {
				woke.current = idle && e.pointerType === "touch";
				wake();
			}}
			onClickCapture={(e) => {
				if (woke.current) e.stopPropagation();
				woke.current = false;
			}}
			className={cx(
				"relative aspect-video overflow-hidden",
				size ? RADIUS[size] : "rounded-xl",
				"bg-[#000000] font-body",
				idle && "cursor-none",
				className,
			)}
			style={style}
		>
			{src ? (
				// Clic en el vídeo: atajo de ratón; con teclado está el botón de la barra
				<video
					ref={video}
					src={src}
					poster={poster}
					playsInline
					muted={muted}
					onClick={toggle}
					onPlay={() => setPlaying(true)}
					onPause={() => setPlaying(false)}
					onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
					// Another `src`: the browser stops and starts from zero at normal speed, without a `pause`
					onEmptied={() => {
						setPlaying(false);
						setTime(0);
						setTotal(duration);
						setSpeedIndex(0);
						setTrack(-1);
					}}
					onLoadStart={() => setFailed(false)}
					onDurationChange={(e) => readDuration(e.currentTarget)}
					onError={() => setFailed(true)}
					className="block size-full object-contain"
				>
					{tracks?.map((t) => (
						<track key={t.src} kind="subtitles" src={t.src} srcLang={t.lang} label={t.label} />
					))}
				</video>
			) : (
				<div className="block size-full bg-primary-solid">
					{poster ? <img src={poster} alt="" className="block size-full object-cover" /> : null}
				</div>
			)}
			{cue ? (
				<p
					className={cx(
						"pointer-events-none absolute inset-x-0 m-0 px-4 text-center text-md font-medium text-balance whitespace-pre-line text-[#ffffff]",
						idle ? "bottom-4" : "bottom-16",
					)}
				>
					<span className="rounded-sm bg-[#000000b2] box-decoration-clone px-1.5 py-0.5">
						{cue}
					</span>
				</p>
			) : null}
			{failed ? (
				<p
					role="alert"
					className="absolute inset-x-0 top-1/2 m-0 -translate-y-1/2 px-6 text-center text-sm font-medium text-balance text-[#ffffff]"
				>
					{l.error}
				</p>
			) : playing ? null : (
				// Atajo de ratón: con teclado se usa el botón de la barra, que es el mismo control
				<button
					type="button"
					tabIndex={-1}
					aria-hidden="true"
					onClick={toggle}
					className="absolute top-1/2 left-1/2 -mt-8 -ml-8 inline-flex size-16 cursor-pointer items-center justify-center rounded-full border-0 bg-[#ffffff4d] text-[#ffffff] [backdrop-filter:var(--backdrop-blur-lg)]"
				>
					<Play size={24} className="translate-x-px" />
				</button>
			)}
			{size ? (
				<div className={cx("@container absolute inset-x-0 bottom-0", bar)}>
					<div
						className={cx(
							"flex items-center bg-[linear-gradient(to_bottom,#00000000,#0000004d)] text-[#ffffff]",
							BAR[size],
						)}
					>
						<button
							type="button"
							className={SBTN}
							onClick={toggle}
							aria-label={playing ? l.pause : l.play}
						>
							<DynIcon icon={playing ? PauseCircle : Play} size={16} />
						</button>
						{size === "sm" ? null : (
							<>
								{size === "lg" ? (
									<>
										<button
											type="button"
											className={SBTN}
											onClick={toggleMute}
											aria-label={muted ? l.unmute : l.mute}
										>
											<DynIcon
												icon={muted || volume === 0 ? VolumeX : VolumeMax}
												size={16}
											/>
										</button>
										<input
											type="range"
											min={0}
											max={1}
											step={0.05}
											value={muted ? 0 : volume}
											aria-label={l.volume}
											onChange={(e) => {
												const n = Number(e.target.value);
												setVolume(n);
												setMuted(n === 0);
												if (video.current) {
													video.current.volume = n;
													video.current.muted = n === 0;
												}
											}}
											className={cx(
												"mr-2 hidden h-1 w-11 shrink-0 @md:block cursor-pointer appearance-none rounded-full bg-[linear-gradient(to_right,#ffffff_var(--p),#ffffff4d_var(--p))]",
												FOCUS,
												THUMB,
											)}
											style={
												{ "--p": `${(muted ? 0 : volume) * 100}%` } as CSSProperties
											}
										/>
									</>
								) : null}
								<div className="flex min-w-0 flex-1 items-center gap-2 px-1 text-xs font-semibold tabular-nums">
									<span className="w-9 shrink-0">{clock2(time)}</span>
									<input
										type="range"
										min={0}
										max={total || 1}
										step={0.1}
										value={time}
										aria-label={l.seek}
										aria-valuetext={l.position(clock(time), clock(total))}
										onChange={(e) => seek(Number(e.target.value))}
										className={cx(
											"h-2 min-w-px flex-1 cursor-pointer appearance-none rounded-full bg-[linear-gradient(to_right,#ffffff_var(--p),#ffffff4d_var(--p))]",
											FOCUS,
											THUMB,
										)}
										style={
											{ "--p": `${total ? (time / total) * 100 : 0}%` } as CSSProperties
										}
									/>
									<span
										className={cx(
											"w-[42px] shrink-0",
											size === "lg" && "hidden @xs:block",
										)}
									>
										-{clock2(total - time)}
									</span>
								</div>
								{size === "lg" ? (
									<button
										type="button"
										className={cx(SBTN, "min-w-8 justify-center text-xs font-semibold")}
										onClick={nextSpeed}
										aria-label={`${l.speed}: ${speed}x`}
									>
										{speed}x
									</button>
								) : (
									<button
										type="button"
										className={SBTN}
										onClick={toggleMute}
										aria-label={muted ? l.unmute : l.mute}
									>
										<DynIcon icon={muted ? VolumeX : VolumeMax} size={16} />
									</button>
								)}
							</>
						)}
						{size === "sm" ? (
							<>
								<button
									type="button"
									className={SBTN}
									onClick={toggleMute}
									aria-label={muted ? l.unmute : l.mute}
								>
									<DynIcon icon={muted ? VolumeX : VolumeMax} size={16} />
								</button>
								<span className="flex-1" />
							</>
						) : null}
						{captions(SBTN, 16)}
						<button
							type="button"
							className={SBTN}
							aria-label={full ? l.exitFullscreen : l.fullscreen}
							onClick={toggleFull}
						>
							<DynIcon icon={full ? Minimize01 : Maximize01} size={16} />
						</button>
					</div>
				</div>
			) : (
				<div className={cx("@container absolute inset-x-0 bottom-0", bar)}>
					<div className="flex items-center gap-2 bg-[linear-gradient(to_top,#000000b2,#00000000)] px-4 pt-6 pb-3 text-[#ffffff]">
						<button
							type="button"
							className={BTN}
							onClick={toggle}
							aria-label={playing ? l.pause : l.play}
						>
							<DynIcon icon={playing ? PauseCircle : Play} size={20} />
						</button>
						<span className="text-sm font-medium whitespace-nowrap tabular-nums">
							{tracks?.length ? (
								// On a phone, the progress needs the room more than the total
								<>
									{clock(time)}
									<span className="hidden @xs:inline"> / {clock(total)}</span>
								</>
							) : (
								`${clock(time)} / ${clock(total)}`
							)}
						</span>
						<input
							type="range"
							min={0}
							max={total || 1}
							step={0.1}
							value={time}
							aria-label={l.seek}
							aria-valuetext={l.position(clock(time), clock(total))}
							onChange={(e) => {
								const n = Number(e.target.value);
								setTime(n);
								if (video.current) video.current.currentTime = n;
							}}
							className={cx(
								"h-1 min-w-px flex-1 cursor-pointer appearance-none rounded-full bg-[linear-gradient(to_right,#ffffff_var(--p),#ffffff4d_var(--p))]",
								FOCUS,
								THUMB,
							)}
							style={{ "--p": `${total ? (time / total) * 100 : 0}%` } as CSSProperties}
						/>
						<button
							type="button"
							className={BTN}
							onClick={() => {
								if (video.current) video.current.muted = !muted;
								setMuted(!muted);
							}}
							aria-label={muted ? l.unmute : l.mute}
						>
							<DynIcon icon={muted ? VolumeX : VolumeMax} size={20} />
						</button>
						{captions(BTN, 20)}
						<button
							type="button"
							className={BTN}
							aria-label={full ? l.exitFullscreen : l.fullscreen}
							onClick={toggleFull}
						>
							<DynIcon icon={full ? Minimize01 : Maximize01} size={20} />
						</button>
					</div>
				</div>
			)}
		</div>
	);
}
