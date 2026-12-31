import { Pin01 } from "@untitledui/icons";
import type { CSSProperties, HTMLAttributes, ReactElement } from "react";
import { ChatHold } from "../internal/chat-hold.js";
import { type ChatMessage, ChatRow, type ChatRowLabels, hasNote, isBoxed } from "../internal/chat-line.js";
import { cx } from "../internal/cx.js";
import type { ChatEmotes } from "../internal/emotes.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { Named, Telling } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { keyText, STREAM_ROOT, stableKeys } from "../internal/stream.js";
import type { Words } from "../internal/tell.js";

export type { ChatMessage, ChatMessageType, ChatTone } from "../internal/chat-line.js";
export type { ChatEmote, ChatEmotes } from "../internal/emotes.js";

/** The texts that the component brings, to replace or translate them. */
export interface ChatBoxLabels extends ChatRowLabels {
	/**
	 * The action of choosing a message: it goes in its mark and at the start of its accessible name.
	 * @default "Destacar"
	 */
	select: string;
	/** The mark of the chosen one. @default "Destacado" */
	selected: string;
	/** What it says while it waits for the mouse or the focus to leave, if there are new messages. @default "Chat en pausa" */
	paused: string;
	/** Accessible name of each message, with the action first: `user` arrives empty if it is not text. */
	selectName: (action: string, user: string, text: string) => string;
}

export interface ChatBoxProps {
	/**
	 * From the oldest to the newest; no more than 12 visible. With `animate`, two equal messages from the same person
	 * need an `id`.
	 */
	messages: ChatMessage[];
	/**
	 * Width, in px or as in CSS.
	 * @default 420
	 */
	width?: number | string;
	/**
	 * Height, in px or as in CSS. The messages that do not fit go out at the top.
	 * @default 520
	 */
	height?: number | string;
	/**
	 * Background mixed with transparency and a blur of 16px, readable over white too; solid if the browser does not
	 * have `color-mix`.
	 */
	translucent?: boolean;
	/**
	 * Fades out the top of the list.
	 * @default true
	 */
	fade?: boolean;
	/** A new message opens its place in 250 ms and pushes the others up. With less motion, it only fades in. */
	animate?: boolean;
	/**
	 * Makes the messages selectable (an extension of the guide): each one with an `id` and without `selectable: false`,
	 * except those of type `event` or `deleted`, becomes a button that calls `onSelect` with its message, with a mark
	 * on the right that says what it does ("Destacar"). The list scrolls to reach the ones that do not fit. Without it,
	 * the chat is read-only.
	 */
	onSelect?: (message: ChatMessage) => void;
	/**
	 * Icon of that mark, for another action than highlighting, such as moderating. Only with `onSelect`.
	 * @default Pin01
	 */
	selectIcon?: IconProp;
	/**
	 * `id` of the chosen message: it gets `aria-pressed`, the background and the line of the highlighted lines of
	 * CodeSnippet, and the "Destacado" mark. Only with `onSelect`.
	 */
	selectedId?: string | number;
	/**
	 * Reads each new message out in a screen reader. `false` for a fast chat next to something else.
	 * @default true
	 */
	announce?: boolean;
	/** Emotes by name: each word of a message that is one of them shows its image. See `sevenTvEmotes` for 7TV. */
	emotes?: ChatEmotes;
	/**
	 * Text size: `sm` (16 px), `md` (20 px) or `lg` (28 px), for a 1,920 px canvas.
	 * @default "md"
	 */
	size?: "sm" | "md" | "lg";
	/** Texts of each type of message and, with `onSelect`, of the mark and the accessible name. */
	labels?: Partial<ChatBoxLabels>;
	/**
	 * Language of the figures, such as `en-GB`. By default, the one of the nearest
	 * `RegulaMessages` and, without it, `es-ES`.
	 */
	locale?: string;
	/**
	 * Name of the list for screen readers.
	 * @default "Chat del directo"
	 */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// The mask only uses the alpha: opaque black past 30%, transparent at the edge.
const FADE: CSSProperties = {
	// color-fijo: fade mask (only the alpha counts), like BackgroundPattern
	maskImage: "linear-gradient(to bottom, transparent 0, black 30%)",
	WebkitMaskImage: "linear-gradient(to bottom, transparent 0, black 30%)",
};
// A list that scrolls: as high as the space above the first message, so that all of them can be read
const FADE_SCROLL: CSSProperties = {
	// color-fijo: only the alpha counts
	maskImage: "linear-gradient(to bottom, transparent 0, black 3rem)",
	WebkitMaskImage: "linear-gradient(to bottom, transparent 0, black 3rem)",
};

// regula-ignore TYP-003: it goes over a video of 1920x1080, which is seen smaller
const TEXT = { sm: "text-md", md: "text-xl", lg: "text-[1.75rem] leading-10" };
// Badges and logos, in px
const MARK = { sm: 18, md: 20, lg: 28 };

// The row opens from nothing, so the ones above go up with it instead of jumping. Every row has it, not only the last:
// several messages can arrive at once.
const OPEN =
	"grid grid-rows-[1fr] motion-safe:animate-[regula-open_250ms_cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-opacity motion-reduce:duration-250 motion-reduce:starting:opacity-0";

/** Messages that are painted without `onSelect`: many more than fit. */
const MOST = 100;

const contentKey = (m: ChatMessage) => `${keyText(m.user)}|${m.text}`;

/** Chat of the live stream for an overlay: anchored at the bottom, faded at the top and always dark. */
export function ChatBox({
	messages,
	width,
	height,
	translucent = false,
	fade = true,
	animate = false,
	onSelect,
	selectIcon = Pin01,
	selectedId,
	labels,
	locale,
	emotes,
	announce = true,
	size = "md",
	"aria-label": ariaLabel,
	className,
}: ChatBoxProps) {
	const gap = animate ? "py-2.5" : "gap-3 py-4";
	const box: CSSProperties = {};
	if (width != null) box.width = width;
	if (height != null) box.height = height;
	const view = (
		shown: ChatMessage[],
		tell = (words: Words) => (typeof words === "string" ? words : words.es),
		waiting = false,
		handlers?: HTMLAttributes<HTMLDivElement>,
	) => {
		const selectLabel = tell(labels?.select ?? say("chatSelect"));
		const selectedLabel = tell(labels?.selected ?? say("chatSelected"));
		// shortcut: the mark is not measured, its room is 0.6em per letter; measure it if a very long name is cut too soon
		const letters = Math.max(selectLabel.length, selectedLabel.length);
		const keys = stableKeys(shown, contentKey);
		// Nobody can go back in the one that does not scroll, and in a long stream it would only slow it down
		const from = onSelect ? 0 : Math.max(0, shown.length - MOST);
		const rows = shown.slice(from).map((m, i) => {
			const key = keys[from + i] as string;
			const row = cx(TEXT[size], "min-w-0 wrap-anywhere text-primary");
			const line = (
				<ChatRow message={m} emotes={emotes} labels={labels} locale={locale} mark={MARK[size]} />
			);
			// Half of the gap above and half below: a focus ring needs its room inside what is cut while it opens
			const enter = (node: ReactElement) =>
				animate ? (
					<div key={key} className={cx("shrink-0", OPEN)}>
						<div className="min-h-0 min-w-0 overflow-y-clip">
							<div className="py-1.5">{node}</div>
						</div>
					</div>
				) : (
					node
				);
			if (!onSelect)
				return enter(
					<div key={key} className={row}>
						{line}
					</div>,
				);
			// With `onSelect`, all the rows have the same padding, so that they do not shift against each other.
			const pad = "rounded-md px-2 py-1";
			if (m.id == null || m.selectable === false || m.type === "event" || m.type === "deleted")
				return enter(
					<div key={key} className={cx(row, pad)}>
						{line}
					</div>,
				);
			const selected = m.id === selectedId;
			return enter(
				<button
					key={key}
					type="button"
					aria-pressed={selected}
					// The name starts with the action (design D3 of clarify-chat-selection); the state goes in aria-pressed.
					aria-label={
						labels?.selectName?.(selectLabel, keyText(m.user), m.text) ??
						tell(say("chatSelectName", selectLabel, keyText(m.user), m.text))
					}
					onClick={() => onSelect(m)}
					style={{ "--chat-label": `${letters * 0.6 * 0.875 + 2.25}rem` } as CSSProperties}
					className={cx(
						row,
						pad,
						// The name leaves the mark its room: when it does not fit beside it, it would go to the next line
						// Over a message with a note, the mark is at the side of the note
						!hasNote(m) && "[--chat-mark:var(--chat-label)]",
						!hasNote(m) &&
							!selected &&
							"@max-sm:[--chat-mark:2rem] [@media(hover:none)]:[--chat-mark:2rem]",
						// `flow-root` contains the float of the mark.
						"group relative flow-root w-full cursor-pointer overflow-clip text-left transition-colors duration-100 focus-visible:shadow-focus-ring focus-visible:outline-none",
						// Like the highlighted lines of CodeSnippet (D2), with the brand background at 15%: in dark, bg-brand-primary_alt
						// is the same gray as the chat and would not be seen. The stripe is a pseudo-element and not a shadow, so that
						// the focus ring does not cover it.
						selected
							? "bg-brand-primary/15 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-(--fg-brand-primary)"
							: "hover:bg-secondary_hover",
					)}
				>
					{/* Mark of the action (D1): it floats on the right and is one line high, so only the first line of the message
					    leaves it room and the others take the full width. It always takes its place, so that the text does not move
					    when it appears. */}
					<span
						aria-hidden="true"
						data-chat-action=""
						className={cx(
							"float-right ml-3 flex items-center transition-opacity duration-100",
							// As high as the first line, so the second one has the whole width
							hasNote(m) ? "h-5" : "h-[1lh]",
							isBoxed(m) && "mt-2 mr-3",
							m.type === "superChat" && "text-white",
							!selected &&
								"opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100",
						)}
					>
						<span
							className={cx(
								"inline-flex items-center gap-1.5 text-sm font-medium",
								m.type !== "superChat" &&
									(selected ? "text-brand-secondary" : "text-tertiary"),
							)}
						>
							{iconSlot(
								selectIcon,
								16,
								cx(
									"flex-none",
									m.type !== "superChat" &&
										(selected ? "text-fg-brand-primary" : "text-fg-quaternary"),
								),
							)}
							<span className={cx(!selected && "@max-sm:hidden [@media(hover:none)]:hidden")}>
								{selected ? selectedLabel : selectLabel}
							</span>
						</span>
					</span>
					<span data-chat-text="">{line}</span>
				</button>,
			);
		});
		return (
			<Named
				as="div"
				role="log"
				aria-live={announce ? "polite" : "off"}
				aria-label={ariaLabel ?? say("streamChat")}
				className={cx(
					STREAM_ROOT,
					"relative max-w-full overflow-hidden rounded-2xl border border-secondary",
					width == null && "w-[420px]",
					height == null && "h-[520px]",
					// Tailwind emits the solid colour and, with `@supports (color: color-mix(…))`, the mix at 90%: with less, over
					// white a reply does not reach 4.5:1.
					translucent ? "bg-primary_alt/90 backdrop-blur-lg" : "bg-primary_alt",
					className,
				)}
				style={box}
			>
				{onSelect ? (
					// Reversed, a box that scrolls starts at the bottom and stays there when a message arrives
					<div
						className="@container flex h-full scroll-pt-12 flex-col-reverse overflow-y-auto [scrollbar-width:thin]"
						style={fade ? FADE_SCROLL : undefined}
						{...handlers}
					>
						<div className={cx("flex shrink-0 flex-col px-4", gap, fade && "pt-12")}>{rows}</div>
					</div>
				) : (
					<div
						className={cx("flex h-full flex-col justify-end px-4", gap)}
						style={fade ? FADE : undefined}
					>
						{rows}
					</div>
				)}
				{waiting ? (
					<span
						aria-hidden="true"
						className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-secondary bg-primary px-3 py-1 text-sm font-medium text-secondary shadow-lg"
					>
						{said(labels?.paused ?? say("chatPaused"))}
					</span>
				) : null}
			</Named>
		);
	};
	return onSelect ? (
		<Telling>
			{(tell) => (
				<ChatHold messages={messages}>
					{(shown, waiting, handlers) => view(shown, tell, waiting, handlers)}
				</ChatHold>
			)}
		</Telling>
	) : (
		view(messages)
	);
}
