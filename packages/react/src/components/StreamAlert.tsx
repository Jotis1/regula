import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { PlatformMark, type StreamPlatform } from "../internal/platform.js";
import { said } from "../internal/say.js";
import {
	finite,
	STREAM_ROOT,
	type StreamAlertSize,
	type StreamEventLabels,
	type StreamEventType,
	type StreamMotion,
	streamDetail,
	streamFigure,
	streamIcon,
	streamMotion,
	streamSize,
	streamText,
	streamType,
} from "../internal/stream.js";
import { StreamFigure } from "../internal/stream-figure.js";

export interface StreamAlertProps {
	/**
	 * What happened: it decides the label, the icon and the text. One that is not in the list counts as `follow`.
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
	 * @default "follow"
	 */
	type?: StreamEventType;
	/**
	 * `sm` is a pill of one line, `md` a card of 480 px and `lg` one of 640 px. Without it, the event decides: `sm` for a
	 * follow, a YouTube subscriber, a redemption or a streak with no message; `lg` for a raid, a hype train, 10 gifts,
	 * 1,000 bits or 50 euros and up. `sm` does not show `message`.
	 */
	size?: StreamAlertSize;
	/** Where it happened, with its logo in white. For a stream that goes out on several platforms. */
	platform?: StreamPlatform;
	/** Who causes the event. */
	user: ReactNode;
	/** The event's figure: gifted subs, raid viewers, bits, streams in a row or money. */
	amount?: number;
	/**
	 * ISO code of the money in `amount`: a Super Chat comes in the viewer's own. One that does not exist leaves the bare
	 * figure.
	 * @default "EUR"
	 */
	currency?: string;
	/** Months of a renewal. */
	months?: number;
	/** Tier of a subscription. */
	tier?: number | string;
	/** Name of the reward that is redeemed (`type="redemption"`). Plain text. */
	reward?: string;
	/**
	 * Message of the viewer. Always plain text: it comes from the public and is painted as it is, never as HTML (that
	 * is why it is a `string` and not a node). Moderate it first.
	 */
	message?: string;
	/** Replaces the default text of the type ("Ya no hay vuelta atrás."…). The figure of `amount` still shows. */
	detail?: ReactNode;
	/** Replaces the label of the type ("Nuevo seguidor"…). */
	label?: ReactNode;
	/** Texts of each type of event, for a stream in another language. `label` and `detail` win over them. */
	labels?: StreamEventLabels;
	/**
	 * Language of the figures, such as `en-GB`. By default, the one of the nearest
	 * `RegulaMessages` and, without it, `es-ES`. Its texts go in `labels`.
	 */
	locale?: string;
	/** Replaces the icon of the type. */
	icon?: IconProp;
	/**
	 * `enter` comes in with a fade and an 8px rise in 250 ms, and its figure counts up from zero; `exit` goes out in
	 * 200 ms. With reduced motion, only a fade.
	 */
	motion?: StreamMotion;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Alert for an event of the stream, bigger the more that happens, always in dark. */
export function StreamAlert({
	type: given = "follow",
	size,
	platform,
	user,
	amount: givenAmount,
	currency,
	months,
	tier,
	reward,
	message,
	detail,
	label,
	labels,
	locale,
	icon,
	motion,
	className,
}: StreamAlertProps) {
	const type = streamType(given);
	const { name } = streamText(type, labels);
	const shownIcon = icon ?? streamIcon(type);
	const amount = finite(givenAmount);
	const data = { amount, currency, months: finite(months), tier, reward };
	const shown = size ?? streamSize(type, data, message);
	const live = { role: "status", "aria-live": "polite" } as const;
	const root = cx(STREAM_ROOT, "max-w-full", streamMotion(motion));

	if (shown === "sm") {
		// With no data the default text is a joke about it, not what happened: the pill has to say that
		const what =
			type === "redemption" ||
			months ||
			tier ||
			(amount != null && type !== "follow" && type !== "subscriber")
				? streamDetail(type, data, labels, locale)
				: name;
		// It goes on after the name: no capital and no full stop
		const says =
			typeof what === "string" ? what.charAt(0).toLowerCase() + what.slice(1).replace(/\.$/, "") : what;
		return (
			<div
				{...live}
				className={cx(
					root,
					"flex w-fit items-center gap-3 rounded-full border border-secondary bg-primary_alt py-2 pr-5 pl-2 shadow-xl",
					className,
				)}
			>
				<span className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-tertiary text-fg-brand-primary">
					{iconSlot(shownIcon, 20)}
				</span>
				<span className="min-w-0 truncate text-md">
					{/* A name can turn around what goes after it */}
					<bdi className="font-semibold text-primary">{user}</bdi>{" "}
					<span className="text-tertiary">{said(detail ?? label ?? says)}</span>
				</span>
				<PlatformMark platform={platform} />
			</div>
		);
	}

	const figure = streamFigure(type, amount, labels);
	const text = detail ?? (figure ? null : streamDetail(type, data, labels, locale));
	const count = figure ? (
		<StreamFigure
			value={amount as number}
			money={figure.money}
			currency={currency}
			locale={locale}
			enter={motion === "enter"}
		/>
	) : null;

	if (shown === "lg")
		return (
			<div
				{...live}
				className={cx(
					root,
					// The figure is as big as its card lets it
					"@container relative isolate w-[640px] overflow-hidden rounded-3xl bg-brand-solid text-white shadow-2xl",
					className,
				)}
			>
				<span
					aria-hidden="true"
					className="absolute -right-4 -bottom-8 -z-10 opacity-20 @md:-right-8 @md:-bottom-14 @max-md:[&_svg]:size-28 [&_svg]:stroke-1"
				>
					{iconSlot(shownIcon, 220)}
				</span>
				<div className="flex flex-col p-6 @md:p-8">
					<span className="flex items-center gap-2 text-lg font-medium">
						<PlatformMark platform={platform} size={20} />
						{label ?? name}
					</span>
					<span className="mt-1 font-display text-display-xs font-semibold wrap-anywhere @md:text-display-md">
						{user}
					</span>
					{figure ? (
						<span className="mt-4 flex flex-wrap items-baseline gap-x-3">
							<span className="font-display text-display-md font-semibold @md:text-display-2xl">
								{count}
							</span>
							{figure.unit ? <span className="text-xl">{figure.unit}</span> : null}
						</span>
					) : null}
					{text ? <span className="mt-3 text-lg wrap-anywhere">{said(text)}</span> : null}
					{message ? <span className="mt-3 text-lg wrap-anywhere">{message}</span> : null}
				</div>
			</div>
		);

	return (
		<div
			{...live}
			className={cx(
				root,
				"@container w-[480px] rounded-2xl border border-secondary bg-primary_alt p-6 shadow-xl",
				className,
			)}
		>
			<div className="flex items-start gap-4">
				<span className="inline-flex size-12 flex-none items-center justify-center rounded-xl bg-brand-solid text-white">
					{iconSlot(shownIcon, 24)}
				</span>
				{/* The figure goes to the right, and under the name in a narrow card */}
				<div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-1 @sm:flex-nowrap">
					<div className="flex min-w-0 flex-1 flex-col gap-0.5">
						<span className="flex items-center gap-1.5 text-sm font-medium text-primary">
							<PlatformMark platform={platform} />
							<span className="text-tertiary">{label ?? name}</span>
						</span>
						<span className="font-display text-display-xs font-semibold wrap-anywhere text-primary">
							{user}
						</span>
						{text ? (
							<span className="text-md wrap-anywhere text-secondary">{said(text)}</span>
						) : null}
					</div>
					{figure ? (
						<span className="flex w-full flex-wrap items-baseline gap-x-2 @sm:w-auto @sm:flex-col @sm:items-end">
							<span className="font-display text-display-sm font-semibold text-primary">
								{count}
							</span>
							{figure.unit ? (
								<span className="text-sm text-tertiary">{figure.unit}</span>
							) : null}
						</span>
					) : null}
				</div>
			</div>
			{message ? (
				<span className="mt-4 block rounded-lg bg-tertiary px-3 py-2 text-md wrap-anywhere text-secondary">
					{message}
				</span>
			) : null}
		</div>
	);
}
