// Row of a chat message: ChatBox and StreamPinnedMessage share it so that they look the same.

import { Announcement01, CornerUpLeft, SlashCircle01 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { ChatBadge, type ChatBadgeImage, type ChatBadgeType } from "../components/ChatBadge.js";
import { cx } from "./cx.js";
import { type ChatEmotes, ChatText, onlyEmotes } from "./emotes.js";
import { DynIcon } from "./icon.js";
import { PlatformMark, type StreamPlatform } from "./platform.js";
import { Said } from "./said.js";
import { said, say } from "./say.js";
import { finite, type StreamEventType, streamIcon } from "./stream.js";

export type ChatTone = "brand" | "sky" | "emerald" | "pink" | "purple" | "orange" | "indigo" | "neutral";

/** `highlight` is paid with channel points; `superChat` carries `amount`; `event` carries `event`. */
export type ChatMessageType = "message" | "highlight" | "announcement" | "superChat" | "event" | "deleted";

/** A message of the chat. */
export interface ChatMessage {
	/**
	 * What kind of message it is.
	 * - `message`: what a person writes, as a line of text.
	 * - `highlight`: a message paid with channel points, in a box with a border and a note above.
	 * - `announcement`: a notice of the channel, in a grey box with a megaphone.
	 * - `superChat`: a message paid with money: its `amount` goes in a solid band above the text.
	 * - `event`: something that happened, such as a follow: the icon of `event`, and `text` tells it.
	 * - `deleted`: a removed message. It says so, and its text is not in the page.
	 * @default "message"
	 */
	type?: ChatMessageType;
	/** Where it was written, with its logo before the name. For a chat that joins several platforms. */
	platform?: StreamPlatform;
	/** The message it answers, in one line above. */
	replyTo?: { user: string; text: string };
	/** First message of this person in the channel. */
	first?: boolean;
	/** What was paid, with `type="superChat"`. */
	amount?: number;
	/**
	 * ISO code of the money in `amount`.
	 * @default "EUR"
	 */
	currency?: string;
	/**
	 * What happened, with `type="event"`: it gives the icon, and `text` tells it.
	 * @default "follow"
	 */
	event?: StreamEventType;
	/** Who writes it. */
	user: ReactNode;
	/**
	 * What the viewer writes. Always plain text: it comes from the public and is painted as it is, never as HTML (that
	 * is why it is a `string` and not a node).
	 */
	text: string;
	/**
	 * Tone of the name: the `utility-<tone>-700` scale.
	 * @default "neutral"
	 */
	tone?: ChatTone;
	/**
	 * Badges before the name, no more than three: from the list of `ChatBadge`, or images of the channel with their
	 * title.
	 */
	badges?: (ChatBadgeType | ChatBadgeImage)[];
	/**
	 * Stable key. Without it, it is derived from the user and the text: with `animate`, two equal messages from the
	 * same person need it so that the right one comes in. With `onSelect` in ChatBox, it is needed to choose the
	 * message.
	 */
	id?: string | number;
	/**
	 * With `onSelect` in ChatBox, `false` leaves it out of the selection (a bot, for example).
	 * @default true
	 */
	selectable?: boolean;
}

// Whole classes: Tailwind only generates the ones it sees written.
const TONE: Record<ChatTone, string> = {
	brand: "text-utility-brand-700",
	sky: "text-utility-sky-700",
	emerald: "text-utility-emerald-700",
	pink: "text-utility-pink-700",
	purple: "text-utility-purple-700",
	orange: "text-utility-orange-700",
	indigo: "text-utility-indigo-700",
	neutral: "text-utility-neutral-700",
};

/** The texts that the component brings, to replace or translate them. */
export interface ChatRowLabels {
	/** Above a message that somebody highlighted with points. @default "Destacado con puntos" */
	highlight: string;
	/** Above an announcement. @default "Anuncio" */
	announcement: string;
	/** In place of a message that was deleted. @default "Mensaje eliminado" */
	deleted: string;
	/** Above the first message of a person in the channel. @default "Primer mensaje en el canal" */
	first: string;
	/** Read before the person a message answers. @default "Responde a" */
	replyTo: string;
}

interface ChatLineProps {
	message: ChatMessage;
	emotes?: ChatEmotes;
	/** Side in px of the badges and the platform's logo. */
	mark?: number;
	/** What a deleted message says. */
	deleted?: string;
}

/** Logo and badges, in a box one line high, so they stay centred with the name at any size. */
function Marks({ message: m, mark }: { message: ChatMessage; mark: number }) {
	if (!m.badges?.length && !m.platform) return null;
	return (
		<span className="mr-2 inline-flex h-[1lh] flex-none items-center gap-1 align-top">
			<PlatformMark platform={m.platform} size={mark} />
			{m.badges?.map((b) =>
				typeof b === "string" ? (
					<ChatBadge key={b} type={b} size={mark} />
				) : (
					<ChatBadge key={b.src} {...b} size={mark} />
				),
			)}
		</span>
	);
}

/**
 * Badges, name with a colon and text of a message, inline (design D7 and D8 of add-live-interaction-pieces). The badges
 * and the name go in a group that does not break; the text follows and breaks wherever it needs to.
 */
export function ChatLine({ message: m, emotes, mark = 20, deleted }: ChatLineProps) {
	// Its text must not be in the page at all
	if (m.type === "deleted")
		return (
			<span className="text-tertiary">
				<SlashCircle01
					size={mark}
					aria-hidden="true"
					className="mr-2 inline-block h-[1lh] align-top"
				/>
				{said(deleted ?? say("chatDeleted"))}
			</span>
		);
	return (
		<>
			{/* Next to big emotes the line is taller: the name goes in the middle, with its badges */}
			<span
				className={cx(
					"inline-flex max-w-[calc(100%-var(--chat-mark,0px))] items-center whitespace-nowrap",
					onlyEmotes(m.text, emotes) ? "align-middle" : "align-top",
				)}
			>
				<Marks message={m} mark={mark} />
				<span
					className={cx(
						"mr-2 min-w-0 truncate font-semibold",
						TONE[m.tone ?? "neutral"] ?? TONE.neutral,
					)}
				>
					<bdi>{m.user}</bdi>
					{/* A Super Chat can come without a text */}
					{m.text ? ":" : null}
				</span>
			</span>
			{/* Without a space between the name and the text there would be nowhere to break the line, and `wrap-anywhere`
			   would cut the first word in half. `<wbr>` gives that break point without taking up space. */}
			<wbr />
			<span className="text-primary">
				<ChatText text={m.text} emotes={emotes} />
			</span>
		</>
	);
}

/** Types with a box of their own, to tell them apart from a line of text. */
export const isBoxed = (m: ChatMessage) =>
	m.type === "highlight" || m.type === "announcement" || m.type === "superChat" || m.type === "event";

/** With a note above the message, in smaller text. */
export const hasNote = (m: ChatMessage) =>
	m.type === "highlight" || m.type === "announcement" || !!m.first || !!m.replyTo;

/** A message in ChatBox: the line, with what its type, `first` and `replyTo` add around it. All `span`: it can go in a button. */
export function ChatRow({
	labels,
	locale,
	...line
}: ChatLineProps & { labels?: Partial<ChatRowLabels>; locale?: string }) {
	const { message: m, emotes, mark = 20 } = line;
	const note = "mb-0.5 flex items-center gap-1.5 text-[max(0.875rem,0.7em)] leading-normal font-medium";
	if (m.type === "deleted") return <ChatLine {...line} deleted={labels?.deleted} />;
	if (m.type === "event") {
		const Icon = streamIcon(m.event ?? "follow");
		return (
			<span className="flex gap-2.5 rounded-lg bg-brand-primary/15 px-3 py-2">
				<span className="flex h-[1lh] flex-none items-center gap-1.5">
					<PlatformMark platform={m.platform} size={mark} />
					<DynIcon icon={Icon} size={mark} className="text-fg-brand-primary" />
				</span>
				<span className="min-w-0">
					<bdi className="font-semibold">{m.user}</bdi>{" "}
					<span className="text-secondary">
						<ChatText text={m.text} emotes={emotes} />
					</span>
				</span>
			</span>
		);
	}
	if (m.type === "superChat")
		return (
			<span className="block rounded-xl bg-brand-primary/15">
				<span className="block rounded-t-xl bg-brand-solid px-3 py-2 text-white last:rounded-b-xl">
					<span className="flex flex-wrap items-center gap-x-2">
						<PlatformMark platform={m.platform} size={mark} />
						<span className="min-w-0 flex-[1_1_8ch] truncate font-semibold">{m.user}</span>
						{finite(m.amount) != null ? (
							<span className="flex-none font-semibold tabular-nums">
								<Said
									text={{
										figure: m.amount as number,
										currency: m.currency ?? "EUR",
										locale,
									}}
								/>
							</span>
						) : null}
					</span>
				</span>
				{m.text ? (
					<span className="block px-3 py-2">
						<ChatText text={m.text} emotes={emotes} />
					</span>
				) : null}
			</span>
		);
	const body = (
		<>
			{m.type === "highlight" ? (
				<span className={cx(note, "text-brand-secondary")}>
					{said(labels?.highlight ?? say("chatHighlight"))}
				</span>
			) : null}
			{m.type === "announcement" ? (
				<span className={cx(note, "text-tertiary")}>
					<Announcement01 aria-hidden="true" className="size-[1.15em] flex-none" />
					{said(labels?.announcement ?? say("chatAnnouncement"))}
				</span>
			) : null}
			{m.first ? (
				<span className={cx(note, "text-brand-secondary")}>
					{said(labels?.first ?? say("chatFirst"))}
				</span>
			) : null}
			{m.replyTo ? (
				<span className={cx(note, "text-tertiary")}>
					<CornerUpLeft aria-hidden="true" className="size-[1.15em] flex-none" />
					<span className="sr-only">{said(labels?.replyTo ?? say("chatReplyTo"))}</span>
					<span className="min-w-0 truncate">
						<bdi>{m.replyTo.user}</bdi>: <bdi>{m.replyTo.text}</bdi>
					</span>
				</span>
			) : null}
			<ChatLine {...line} />
		</>
	);
	if (!isBoxed(m)) return body;
	return (
		<span
			className={cx(
				"block rounded-xl px-3 py-2",
				m.type === "highlight" ? "inset-ring inset-ring-utility-brand-300" : "bg-tertiary",
			)}
		>
			{body}
		</span>
	);
}
