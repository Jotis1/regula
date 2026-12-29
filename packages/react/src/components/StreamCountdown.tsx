"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { STREAM_ROOT, type StreamTime, secondsLeft, streamClock, TABULAR } from "../internal/stream.js";

/** The size of the digits. */
export type StreamCountdownSize = "md" | "lg" | "xl";

export interface StreamCountdownProps {
	/** Duración fija en segundos. */
	seconds?: number;
	/** Fecha objetivo; manda sobre `seconds`. */
	target?: StreamTime;
	/** Hora fija: congela la cuenta (pruebas y vistas previas). */
	now?: StreamTime;
	/** Detiene la cuenta. */
	paused?: boolean;
	/**
	 * Called once when it gets to 0, to change the scene. Also if `target` had already passed when the page opened. Never
	 * with `now`.
	 */
	onEnd?: () => void;
	/**
	 * `md` 36px - `lg` 60px - `xl` 96px, o un número en px.
	 * @default "lg"
	 */
	size?: StreamCountdownSize | number;
	/** Etiqueta debajo; obligatoria en la práctica si hay dos contadores en pantalla. */
	label?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// regula-ignore TYP-003: it goes over a video of 1920x1080, which is seen smaller
const SIZE: Record<StreamCountdownSize, string> = { md: "text-[36px]", lg: "text-[60px]", xl: "text-[96px]" };

/** Solo para StreamScene: etiqueta más grande (`.jm-st-scene-main .jm-st-count-label` del bundle). No es pública. */
interface CountdownSlots {
	/** Extra classes for the label. Only `StreamScene` uses it; it is not public. */
	labelClassName?: string;
}

/**
 * Lógica de la cuenta: cada segundo mira lo que falta en el reloj, hasta 0, donde se queda. Se reinicia si cambian
 * `seconds`, `target` o `now`; con `now` o `paused` no corre.
 */
function useCountdown({ seconds, target, now, paused, onEnd }: StreamCountdownProps): number {
	// In milliseconds: a `Date` written in place is another object each time the page is painted
	const end = target != null ? new Date(target).getTime() : undefined;
	const fixed = now != null;
	const key = `${end ?? "s"}|${seconds ?? 0}|${fixed ? new Date(now).getTime() : "n"}`;
	const [state, setState] = useState(() => ({ key, left: secondsLeft({ seconds, target, now }) }));
	if (state.key !== key) setState({ key, left: secondsLeft({ seconds, target, now }) });
	const done = state.left === 0;
	const left = useRef(state.left);
	useEffect(() => {
		left.current = state.left;
	});
	useEffect(() => {
		if (paused || fixed || done) return;
		const until = end ?? Date.now() + left.current * 1000;
		const id = setInterval(() => setState({ key, left: secondsLeft({ target: until }) }), 1000);
		return () => clearInterval(id);
	}, [key, end, paused, fixed, done]);

	/** The count that has already said that it ended. */
	const ended = useRef<string>(undefined);
	const counts = Number.isFinite(end ?? seconds);
	useEffect(() => {
		if (!done) ended.current = undefined;
		else if (!paused && !fixed && counts && ended.current !== key) {
			ended.current = key;
			onEnd?.();
		}
	}, [key, done, paused, fixed, counts, onEnd]);
	return state.left;
}

/** Cuenta atrás en mm:ss (h:mm:ss si pasa de una hora) que llega a 00:00 y se queda ahí, siempre en oscuro. */
export function StreamCountdown(props: StreamCountdownProps) {
	return <CountdownView {...props} />;
}

/** La cuenta con sus huecos internos; la usa StreamScene. */
export function CountdownView({
	size = "lg",
	label,
	className,
	labelClassName,
	...time
}: StreamCountdownProps & CountdownSlots) {
	const left = useCountdown(time);
	// React keeps the text of the server even if it is old: painted again as another element, it is the one of now
	const [here, setHere] = useState(false);
	useEffect(() => setHere(true), []);
	const custom = typeof size === "number";
	const style: CSSProperties | undefined = custom ? { fontSize: size } : undefined;
	return (
		// `aria-live="off"`: un lector de pantalla no lee cada tic; el valor está ahí si se consulta.
		<div
			role="timer"
			aria-live="off"
			className={cx(STREAM_ROOT, "inline-flex flex-col items-center gap-1", className)}
		>
			<span
				key={here ? "here" : "server"}
				// Con `target` y sin `now`, el servidor y el navegador pueden ir un segundo distintos.
				suppressHydrationWarning
				className={cx(
					TABULAR,
					// El tamaño antes que `leading-none`: tailwind-merge quita el interlineado que va antes de un `text-*`.
					custom ? null : SIZE[size],
					"leading-none font-semibold tracking-[-0.02em] text-primary",
				)}
				style={style}
			>
				{streamClock(left)}
			</span>
			{label ? (
				<span className={cx("text-sm font-medium text-tertiary", labelClassName)}>{label}</span>
			) : null}
		</div>
	);
}
