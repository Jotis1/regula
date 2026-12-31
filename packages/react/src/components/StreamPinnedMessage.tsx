import { Pin01 } from "@untitledui/icons";
import { ChatLine, type ChatMessage } from "../internal/chat-line.js";
import { cx } from "../internal/cx.js";
import type { ChatEmotes } from "../internal/emotes.js";
import { Said } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { finite, STREAM_ROOT, type StreamMotion, streamMotion } from "../internal/stream.js";

/** The texts that the component brings, to replace or translate them. */
export interface StreamPinnedMessageLabels {
	/** Above the message. @default "Mensaje destacado" */
	pinned: string;
	/** What it says if the message is deleted. @default "Mensaje eliminado" */
	deleted: string;
}

export interface StreamPinnedMessageProps {
	/** The message, as in ChatBox. `text` is plain text. */
	message: ChatMessage;
	/** Emotes by name, as in ChatBox. */
	emotes?: ChatEmotes;
	/** Texts of the card, to translate. */
	labels?: Partial<StreamPinnedMessageLabels>;
	/**
	 * Width, in px or as in CSS.
	 * @default 420
	 */
	width?: number | string;
	/**
	 * Text size, as in ChatBox: `md` (20 px) over the video, `sm` (16 px) in a panel.
	 * @default "md"
	 */
	size?: "sm" | "md";
	/** `enter` comes in in 250 ms; `exit` goes out in 200 ms. With reduced motion, only a fade. */
	motion?: StreamMotion;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** A chat message highlighted on screen, with the same row as ChatBox, always in dark. */
export function StreamPinnedMessage({
	message,
	emotes,
	labels,
	width,
	size = "md",
	motion,
	className,
}: StreamPinnedMessageProps) {
	return (
		<div
			className={cx(
				STREAM_ROOT,
				"max-w-full rounded-2xl border border-secondary bg-primary_alt shadow-xl",
				size === "sm" ? "px-4 py-3" : "px-5 py-4",
				width == null && "w-[420px]",
				streamMotion(motion),
				className,
			)}
			style={width == null ? undefined : { width }}
		>
			<div className="flex items-center gap-1.5 text-sm font-medium text-tertiary">
				<Pin01 size={16} aria-hidden="true" className="flex-none text-fg-brand-primary" />
				{said(labels?.pinned ?? say("pinnedMessage"))}
				{message.type === "superChat" && finite(message.amount) != null ? (
					<span className="ml-auto flex-none text-md font-semibold text-primary tabular-nums">
						<Said
							text={{ figure: message.amount as number, currency: message.currency ?? "EUR" }}
						/>
					</span>
				) : null}
			</div>
			{/* 500 characters do not fit: four lines at most. */}
			<p
				className={cx(
					"m-0 line-clamp-4 wrap-anywhere text-primary",
					size === "sm" ? "mt-1 text-md" : "mt-2 text-xl",
				)}
			>
				<ChatLine
					message={message}
					mark={size === "sm" ? 18 : 20}
					emotes={emotes}
					deleted={labels?.deleted}
				/>
			</p>
		</div>
	);
}
