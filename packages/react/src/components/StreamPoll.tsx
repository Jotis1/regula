import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { PercentSign } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { STREAM_BAR, STREAM_ROOT, type StreamMotion, streamMotion, TABULAR } from "../internal/stream.js";
import { tell } from "../internal/tell.js";
import { AnimatedNumber } from "./AnimatedNumber.js";
import { CheckIcon } from "./CheckIcon.js";

export type StreamPollType = "poll" | "prediction";
export type StreamPollState = "active" | "locked" | "ended";

/** An answer, and its votes. */
export interface StreamPollOption {
	/** Identifies the option. */
	id: string | number;
	/** Text of the option. Plain text: the channel writes it on Twitch. */
	label: string;
	/** Votes of a poll or points bet in a prediction. */
	votes: number;
	/** People who have bet on the option (only in a prediction). */
	users?: number;
}

/** The texts that the component brings, to replace or translate them. */
export interface StreamPollLabels {
	/** Above the question of a poll. @default "Encuesta" */
	poll: string;
	/** Above the question of a prediction. @default "Predicción" */
	prediction: string;
	/** Gets the time as m:ss. @default "Quedan 0:42" */
	remaining: (clock: string) => string;
	/** When nobody can vote any more. @default "Votación cerrada" */
	locked: string;
	/** Gets the text of the winning option. @default "Ha ganado Ni loco" */
	winner: (option: string) => string;
	/** Ended without a winner. @default "Votación terminada" */
	ended: string;
	/** Accessible text of the mark of the winner. @default "ganadora" */
	winnerMark: string;
	/** Gets the figure, already formatted. */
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
	/** From 2 to 10; the ones beyond 10 are not painted. */
	options: StreamPollOption[];
	/**
	 * Seconds left; whoever uses the component keeps the figure up to date (it has no clock). Without it, the time is
	 * not shown.
	 */
	seconds?: number;
	/**
	 * State of the vote: in progress, closed (a locked prediction) or ended.
	 * @default "active"
	 */
	state?: StreamPollState;
	/** Winning option, with `state="ended"`. */
	winnerId?: string | number;
	/** Texts of the poll, to translate. */
	labels?: Partial<StreamPollLabels>;
	/**
	 * Language of the figures, such as `en-GB`. By default, the one of the nearest
	 * `RegulaMessages` and, without it, `es-ES`.
	 */
	locale?: string;
	/**
	 * Width, in px or as in CSS.
	 * @default 420
	 */
	width?: number | string;
	/** Entrance and exit (`enter` / `exit`), as in the rest of the family; `state` is the one of the vote. */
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

/** Poll or prediction of the stream with the progress of each option, the time and the result, always in dark. */
export function StreamPoll({
	type = "poll",
	title,
	options,
	seconds,
	state = "active",
	winnerId,
	labels,
	locale,
	width,
	motion,
	className,
}: StreamPollProps) {
	const shown = options.slice(0, MAX_OPTIONS);
	const total = shown.reduce((sum, o) => sum + count(o.votes), 0);
	const most = Math.max(...shown.map((o) => count(o.votes)));
	const ended = state === "ended";
	const winner = ended ? shown.find((o) => o.id === winnerId) : undefined;
	const left = clock(seconds as number);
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
				<span className="font-medium text-tertiary">
					{said(
						prediction
							? (labels?.prediction ?? say("prediction"))
							: (labels?.poll ?? say("poll")),
					)}
				</span>
				{state === "locked" ? (
					<span className="font-medium text-secondary">
						{said(labels?.locked ?? say("pollLocked"))}
					</span>
				) : state === "active" && Number.isFinite(seconds) ? (
					// `aria-live="off"`, like StreamCountdown: it is not read every second.
					<span role="timer" aria-live="off" className={cx(TABULAR, "text-tertiary")}>
						{said(labels?.remaining?.(left) ?? say("pollRemaining", left))}
					</span>
				) : null}
			</div>
			<p className="mt-1 text-lg font-semibold wrap-anywhere text-primary">{title}</p>
			<ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
				{shown.map((o) => {
					const votes = count(o.votes);
					const pct = total > 0 ? Math.round((votes / total) * 100) : 0;
					const won = winner?.id === o.id;
					const figure = { figure: votes, locale };
					const users = { figure: count(o.users), locale };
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
									{won ? (
										<span className="sr-only">
											{" ("}
											{said(labels?.winnerMark ?? say("pollWinnerMark"))})
										</span>
									) : null}
								</span>
								{prediction ? (
									<span className={cx(TABULAR, "block text-xs")}>
										{said(labels?.people?.(tell(users)) ?? say("pollPeople", users))}
									</span>
								) : null}
							</span>
							<span className={cx(TABULAR, "flex-none text-sm")}>
								<b className="font-semibold">
									<AnimatedNumber value={pct} />
									<PercentSign locale={locale} />
								</b>
								{" - "}
								{said(
									prediction
										? (labels?.points?.(tell(figure)) ?? say("pollPoints", figure))
										: (labels?.votes?.(tell(figure)) ?? say("pollVotes", figure)),
								)}
							</span>
						</li>
					);
				})}
			</ul>
			{ended ? (
				<p className="mt-4 text-sm font-medium wrap-anywhere text-secondary">
					{said(
						winner
							? (labels?.winner?.(winner.label) ?? say("pollWinner", winner.label))
							: (labels?.ended ?? say("pollEnded")),
					)}
				</p>
			) : null}
		</div>
	);
}
