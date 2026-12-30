import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { formatNumber } from "../internal/format.js";
import { STREAM_BAR, STREAM_ROOT, type StreamMotion, streamMotion, TABULAR } from "../internal/stream.js";
import { es } from "../messages/es.js";
import { AnimatedNumber } from "./AnimatedNumber.js";
import { CheckIcon } from "./CheckIcon.js";

export type StreamPollType = "poll" | "prediction";
export type StreamPollState = "active" | "locked" | "ended";

/** An answer, and its votes. */
export interface StreamPollOption {
	/** Identifies the option. */
	id: string | number;
	/** Texto de la opción. Texto plano: lo escribe el canal en Twitch. */
	label: string;
	/** Votos de una encuesta o puntos apostados en una predicción. */
	votes: number;
	/** Personas que han apostado por la opción (solo en una predicción). */
	users?: number;
}

/** The texts that the component brings, to replace or translate them. */
export interface StreamPollLabels {
	/** Above the question of a poll. @default "Encuesta" */
	poll: string;
	/** Above the question of a prediction. @default "Predicción" */
	prediction: string;
	/** Recibe el tiempo en m:ss. @default "Quedan 0:42" */
	remaining: (clock: string) => string;
	/** When nobody can vote any more. @default "Votación cerrada" */
	locked: string;
	/** Recibe el texto de la ganadora. @default "Ha ganado Ni loco" */
	winner: (option: string) => string;
	/** Terminada sin ganadora. @default "Votación terminada" */
	ended: string;
	/** Texto accesible de la marca de la ganadora. @default "ganadora" */
	winnerMark: string;
	/** Recibe la cifra ya formateada. */
	votes: (n: string) => string;
	/** Text of a count of points: `n` is the count, already formatted. */
	points: (n: string) => string;
	/** Text of a count of people: `n` is the count, already formatted. */
	people: (n: string) => string;
}

export interface StreamPollProps {
	/**
	 * What is voted.
	 * - `poll`: a question to the chat. It counts votes.
	 * - `prediction`: a bet with channel points on what will happen. It counts points and people.
	 * @default "poll"
	 */
	type?: StreamPollType;
	/** The question. */
	title: ReactNode;
	/** De 2 a 10; las que pasen de 10 no se pintan. */
	options: StreamPollOption[];
	/**
	 * Segundos que quedan; quien usa la pieza pasa la cifra al día (no lleva reloj). Sin ella no se ve el tiempo.
	 */
	seconds?: number;
	/**
	 * Estado de la votación: en marcha, cerrada (predicción bloqueada) o terminada.
	 * @default "active"
	 */
	state?: StreamPollState;
	/** Opción ganadora, con `state="ended"`. */
	winnerId?: string | number;
	/** Texts of the poll, to translate. */
	labels?: Partial<StreamPollLabels>;
	/**
	 * Width, in px or as in CSS.
	 * @default 420
	 */
	width?: number | string;
	/**
	 * Entrada y salida (`enter` / `exit`), como `state` en el resto de la familia: aquí `state` es el de la votación.
	 */
	motion?: StreamMotion;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const MAX_OPTIONS = 10;

/** `42` → `0:42`; `125` → `2:05`. */
const clock = (s: number) => {
	const t = Math.max(0, Math.floor(s));
	return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

const count = (n: number | undefined) =>
	Number.isFinite(n) && (n as number) > 0 ? Math.floor(n as number) : 0;

/** Encuesta o predicción del directo con el avance de cada opción, el tiempo y el resultado, siempre en oscuro. */
export function StreamPoll({
	type = "poll",
	title,
	options,
	seconds,
	state = "active",
	winnerId,
	labels,
	width,
	motion,
	className,
}: StreamPollProps) {
	const t: StreamPollLabels = {
		poll: es.poll,
		prediction: es.prediction,
		remaining: es.pollRemaining,
		locked: es.pollLocked,
		winner: es.pollWinner,
		ended: es.pollEnded,
		winnerMark: es.pollWinnerMark,
		votes: es.pollVotes,
		points: es.pollPoints,
		people: es.pollPeople,
		...labels,
	};
	const shown = options.slice(0, MAX_OPTIONS);
	const total = shown.reduce((sum, o) => sum + count(o.votes), 0);
	const most = Math.max(...shown.map((o) => count(o.votes)));
	const ended = state === "ended";
	const winner = ended ? shown.find((o) => o.id === winnerId) : undefined;
	const prediction = type === "prediction";
	return (
		<div
			className={cx(
				STREAM_ROOT,
				"max-w-full rounded-xl border border-secondary bg-primary_alt px-5 py-4",
				width == null && "w-[420px]",
				streamMotion(motion),
				className,
			)}
			style={width == null ? undefined : { width }}
		>
			<div className="flex items-baseline justify-between gap-4 text-sm">
				<span className="font-medium text-tertiary">{prediction ? t.prediction : t.poll}</span>
				{state === "locked" ? (
					<span className="font-medium text-secondary">{t.locked}</span>
				) : state === "active" && Number.isFinite(seconds) ? (
					// `aria-live="off"`, como StreamCountdown: no se lee cada segundo.
					<span role="timer" aria-live="off" className={cx(TABULAR, "text-tertiary")}>
						{t.remaining(clock(seconds as number))}
					</span>
				) : null}
			</div>
			<p className="mt-1 text-lg font-semibold wrap-anywhere text-primary">{title}</p>
			<ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
				{shown.map((o) => {
					const votes = count(o.votes);
					const pct = total > 0 ? Math.round((votes / total) * 100) : 0;
					const won = winner?.id === o.id;
					const cifra = formatNumber(votes);
					return (
						<li
							key={o.id}
							className="relative isolate flex items-center justify-between gap-4 overflow-hidden rounded-lg bg-tertiary px-4 py-2.5 text-primary"
						>
							{/* The bar is the background of its row. The one ahead is solid; once it ends, only the winner is */}
							<span
								aria-hidden="true"
								data-bar=""
								className={cx(
									"absolute inset-y-0 left-0 -z-10 bg-brand-solid",
									STREAM_BAR,
									(ended ? !won : votes < most) && "opacity-40",
								)}
								style={{ width: `${pct}%` }}
							/>
							<span className="min-w-0">
								<span className="flex items-center gap-1.5 text-md font-semibold">
									{won ? (
										<CheckIcon variant="line" size="sm" className="text-fg-white" />
									) : null}
									<span className="truncate">{o.label}</span>
									{won ? <span className="sr-only">{` (${t.winnerMark})`}</span> : null}
								</span>
								{prediction ? (
									<span className={cx(TABULAR, "block text-xs")}>
										{t.people(formatNumber(count(o.users)))}
									</span>
								) : null}
							</span>
							<span className={cx(TABULAR, "flex-none text-sm")}>
								<b className="font-semibold">
									<AnimatedNumber value={pct} />
									{"\u00a0%"}
								</b>
								{` - ${prediction ? t.points(cifra) : t.votes(cifra)}`}
							</span>
						</li>
					);
				})}
			</ul>
			{ended ? (
				<p className="mt-4 text-sm font-medium wrap-anywhere text-secondary">
					{winner ? t.winner(winner.label) : t.ended}
				</p>
			) : null}
		</div>
	);
}
