import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import { DynIcon } from "../internal/icon.js";
import { PlatformMark, type StreamPlatform } from "../internal/platform.js";
import { said, say } from "../internal/say.js";
import {
	finite,
	keyText,
	STREAM_ROOT,
	type StreamEventLabels,
	type StreamEventType,
	stableKeys,
	streamIcon,
	streamMotion,
	streamShort,
	streamSize,
} from "../internal/stream.js";

/** Something that happened in the channel. */
export interface StreamEventItem {
	/**
	 * What happened: it decides the icon and the text. One that is not in the list counts as `follow`.
	 * - `follow`: a new follower.
	 * - `sub`: a new paid subscription on Twitch.
	 * - `resub`: a subscription that is renewed, with its `months`.
	 * - `gift`: subscriptions given to the chat. `amount`: how many.
	 * - `raid`: another channel sends its viewers. `amount`: how many.
	 * - `bits`: a cheer with bits, the coin of Twitch. `amount`: how many.
	 * - `donation`: money for the channel. `amount`: how much.
	 * - `redemption`: a reward (`reward`) paid with channel points.
	 * - `streak`: a viewer who has not missed a stream. `amount`: how many in a row.
	 * - `charity`: money for a cause, not for the channel. `amount`: how much.
	 * - `hype`: a hype train: the chat gives a lot in a short time.
	 * - `subscriber`: a new subscriber on YouTube, which is free. For a paid one, `member`.
	 * - `member`: a new paid membership on YouTube.
	 * - `milestone`: a member who completes more `months` on YouTube.
	 * - `memberGift`: memberships given to the chat on YouTube. `amount`: how many.
	 * - `superChat`: a message paid with money on YouTube. `amount`: how much.
	 * - `superSticker`: a sticker paid with money on YouTube. `amount`: how much.
	 * - `jewels`: a gift paid with jewels, the coin of YouTube. `amount`: how many.
	 */
	type: StreamEventType;
	/** Where it happened, with its logo in white. For a stream that goes out on several platforms. */
	platform?: StreamPlatform;
	/** Who caused the event. */
	user: ReactNode;
	/** The event's figure: money, bits, raid viewers, gifted subs or streams in a row. */
	amount?: number;
	/**
	 * ISO code of the money in `amount`: a Super Chat comes in the viewer's own. One that does not exist leaves the bare
	 * figure.
	 * @default "EUR"
	 */
	currency?: string;
	/** Months of a renewal. */
	months?: number;
	/** Name of the reward that is redeemed (`type="redemption"`). Plain text. */
	reward?: string;
	/** Replaces the generated line ("Donación - 5,00 €", "Raid entrante - 1.284"). */
	detail?: ReactNode;
	/**
	 * Relative time, such as "2 min" or "now": it is understood at once, while the absolute one has to be worked out.
	 */
	time?: ReactNode;
	/**
	 * Stable key of the event (an addition to the guide). Without it, it is derived from the type, the user and the
	 * figure, so that with `animate` only the new row comes in when an event arrives.
	 */
	id?: string | number;
}

export interface StreamEventsProps {
	/** From the most recent to the oldest. */
	items: StreamEventItem[];
	/**
	 * Rows that are seen. With more than seven it is no longer a list to take in at a glance.
	 * @default 5
	 */
	max?: number;
	/**
	 * Title of the list.
	 * @default "Últimos eventos"
	 */
	title?: ReactNode;
	/**
	 * Width of the list.
	 * @default 360
	 */
	width?: number | string;
	/** The first row comes in with a fade and an 8px rise when it arrives. */
	animate?: boolean;
	/** Texts of each type of event, for a stream in another language. `detail` of an item wins over them. */
	labels?: StreamEventLabels;
	/**
	 * Language of the figures, such as `en-GB`. By default, the one of the nearest
	 * `RegulaMessages` and, without it, `es-ES`. Its texts go in `labels`.
	 */
	locale?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

function contentKey(it: StreamEventItem): string {
	return `${it.type}|${keyText(it.user)}|${it.amount ?? ""}|${it.months ?? ""}|${it.reward ?? ""}`;
}

/** List of the latest events of the channel with icon, user, detail and relative time, always in dark. */
export function StreamEvents({
	items,
	max = 5,
	title,
	width,
	animate = false,
	labels,
	locale,
	className,
}: StreamEventsProps) {
	const titleId = useId();
	const visible = items.slice(0, max);
	// Key by content (and not by position): when an event comes in at the top, the other rows are kept.
	// Repeated ones are counted from the oldest, so the new one is the one with a new key
	const keys = stableKeys([...items].reverse(), contentKey).reverse();
	return (
		<div
			className={cx(
				STREAM_ROOT,
				"max-w-full overflow-hidden rounded-xl border border-secondary bg-primary_alt",
				width == null && "w-[360px]",
				className,
			)}
			style={width == null ? undefined : { width }}
		>
			<div
				id={titleId}
				className="border-b border-secondary px-4 py-3 text-sm font-semibold text-tertiary"
			>
				{said(title ?? say("latestEvents"))}
			</div>
			<ul aria-labelledby={titleId} className="m-0 flex list-none flex-col gap-1 p-2">
				{visible.map((it, i) => {
					const data = { ...it, amount: finite(it.amount), months: finite(it.months) };
					// The ones that would be a big alert stand out, each in its own box
					const big = streamSize(it.type, data) === "lg";
					return (
						<li
							key={keys[i]}
							className={cx(
								"flex items-center gap-3 rounded-lg px-2 py-2",
								big && "bg-brand-primary/15",
								i === 0 && animate && streamMotion("enter"),
							)}
						>
							<span
								className={cx(
									"inline-flex size-8 flex-none items-center justify-center rounded-lg",
									big ? "bg-brand-solid text-white" : "bg-tertiary text-fg-secondary",
								)}
							>
								<DynIcon icon={streamIcon(it.type)} size={16} />
							</span>
							<span className="flex min-w-0 flex-1 flex-col">
								<span className="truncate text-md font-semibold text-primary">{it.user}</span>
								<span className="truncate text-sm text-tertiary">
									{said(it.detail ?? streamShort(it.type, data, labels, locale))}
								</span>
							</span>
							<PlatformMark platform={it.platform} />
							{it.time != null ? (
								<span className="flex-none text-xs text-quaternary">{it.time}</span>
							) : null}
						</li>
					);
				})}
			</ul>
		</div>
	);
}
