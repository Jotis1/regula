import { AlertCircle, Check, Link01 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { initialsOf } from "../internal/initials.js";
import { MessageAudioPlayer } from "../internal/message-audio.js";
import { PHOTO, PHOTO_FILL } from "../internal/photo.js";
import { Named } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { inARow } from "../internal/tell.js";
import { Avatar, type AvatarProps } from "./Avatar.js";
import { FileAttachment } from "./FileAttachment.js";

/** The nine types of the Figma (`Message`, `1242:996`). */
export type MessageType =
	"message" | "reply" | "file" | "audio" | "image" | "video" | "link-preview" | "link" | "typing";

/** A reaction, and how many people left it. */
export interface MessageReaction {
	// regula-ignore CNT-007: a reaction is an emoji that a person picks
	/** The emoji, such as "❤️". */
	emoji: string;
	/** How many people reacted. Without it, one. */
	count?: number;
	/** Name for screen readers, such as "Love it". By default, the emoji. */
	label?: string;
	/** The reaction is the user's own: it is marked and `onReact` removes it. */
	reacted?: boolean;
}

/** A button under the message. */
export interface MessageAction {
	/** Icon of the action. */
	icon: IconProp;
	/** Accessible name of the action. */
	label: string;
	/** Called when the action is pressed. */
	onClick?: () => void;
}

/** The preview of a link. */
export interface MessageLink {
	/** Where the link preview goes. */
	url: string;
	/** Title of the link preview. */
	title?: ReactNode;
	/** Description of the link preview. */
	description?: ReactNode;
	/** Image of the preview (`link-preview`): a URL or a node. */
	image?: string | ReactNode;
}

/** An image or a video sent in the message. */
export interface MessageMedia {
	/** URL of the image or the video. */
	src?: string;
	/** A node in place of `src`, to paint whatever you want. */
	node?: ReactNode;
	/** Alternative text of the image or name of the video. Without it, the image is decorative. */
	alt?: string;
	/** Frame of the video before it is played. */
	poster?: string;
	/** Name under the image, as in the sent ones in Figma. */
	name?: ReactNode;
	/** Size shown under the image, as text (`2.4 MB`). */
	size?: ReactNode;
}

/** A file sent in the message. */
export interface MessageFile {
	/** The file name. */
	name: ReactNode;
	/** Size of the file, as text (`2.4 MB`). */
	size?: ReactNode;
	/** Icon of the type, such as `<FileIcon type="jpg" />` from `@untitledui/file-icons`. */
	icon?: ReactNode;
	/** Where the file can be downloaded. */
	href?: string;
}

/** An audio sent in the message. */
export interface MessageAudio {
	/** URL of the audio file. */
	src?: string;
	/** Duration, written out, such as "00:28". */
	duration: string;
}

export type MessageStatus = "unread" | "read" | "failed";

/** The texts that the component brings, to replace or translate them. */
export interface MessageLabels {
	/** Text for assistive technology: the message has not been read. */
	unread: string;
	/** Text for assistive technology: the message has been read. */
	read: string;
	/** Text for assistive technology: the message failed to send. */
	failed: string;
	/** Accessible name and tooltip of the button that sends a failed message again. */
	retry: string;
	/** Accessible name of the list of reactions. */
	reactions: string;
	/** Accessible name of a reaction: its `label` and how many people used it (`count`). */
	reaction: (label: string, count: number) => string;
	/** Accessible name of the list of actions. */
	actions: string;
	/** Accessible name of the play button of an audio message. */
	play: string;
	/** Accessible name of the pause button of an audio message. */
	pause: string;
	/** Accessible name of the audio message. */
	audio: string;
	/** Text for assistive technology while the other person types. */
	typing: string;
	/** Author of the messages the user sent, when there is no `author`. */
	you: string;
}

export interface MessageProps {
	/** Who writes. In the sent ones, "Tú" by default. */
	author?: ReactNode;
	/** Avatar of a received message (32px). By default, the initials of the author. */
	avatar?: AvatarProps;
	/** When the message was sent, as text. */
	time?: ReactNode;
	/**
	 * Sent by the user: on the right, without an avatar, with a `bg-primary` bubble whose top right corner is square.
	 */
	sent?: boolean;
	/** Online dot on the avatar. */
	online?: boolean;
	/** Under the bubble: reactions, attachments, "Seen". */
	footer?: ReactNode;
	/** Text of the message. Short answers, in paragraphs. */
	children?: ReactNode;
	/**
	 * What the message carries. Each one, except `message` and `typing`, needs its own prop.
	 * - `message`: only text.
	 * - `reply`: text, with the message it answers (`reply`) quoted above.
	 * - `file`: a file to download (`file`), with its icon, name and size.
	 * - `audio`: a voice message (`audio`), with its player.
	 * - `image`: a photo (`media`), with its name and size below.
	 * - `video`: a video (`media`), with its controls.
	 * - `link-preview`: a link (`link`) with its picture above.
	 * - `link`: a link (`link`) with a small box for its title and description, and no picture.
	 * - `typing`: three moving dots: the other person is writing.
	 */
	type?: MessageType;
	/** The text it answers (`reply`), in a quote above the message. */
	reply?: ReactNode;
	/** A file attached to the message. */
	file?: MessageFile;
	/** An audio clip attached to the message. */
	audio?: MessageAudio;
	/** An image or video attached to the message. */
	media?: MessageMedia;
	/** A link preview attached to the message. */
	link?: MessageLink;
	/** Reactions under the message, each with its counter from 2 up. With `onReact`, they are buttons. */
	reactions?: MessageReaction[];
	/** Called with the emoji the user reacted with. */
	onReact?: (emoji: string) => void;
	/** Status of a sent message: sent but not read, read or failed. */
	status?: MessageStatus;
	/** With `status="failed"`, the failure icon is a button that calls this. */
	onRetry?: () => void;
	/** Panel of actions under the bubble (edit, copy, regenerate...), in a dark bar. */
	actions?: MessageAction[];
	/** Texts for assistive technology, to translate. */
	labels?: Partial<MessageLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

function TypingDots({ text }: { text?: string }) {
	return (
		<span className="inline-flex gap-1 py-2">
			<span className="sr-only">{said(text ?? say("chatMessage.typing"))}</span>
			{[0, 1, 2].map((i) => (
				<i
					key={i}
					aria-hidden="true"
					className={cx(
						"size-1.5 rounded-full bg-fg-quaternary motion-safe:animate-[pulse_1s_infinite]",
						i === 1 && "[animation-delay:.2s]",
						i === 2 && "[animation-delay:.4s]",
					)}
				/>
			))}
		</span>
	);
}

const BUBBLE = "text-md wrap-anywhere text-primary shadow-[inset_0_0_0_1px_var(--border-secondary)]";
const bubble = (sent?: boolean) =>
	cx(BUBBLE, sent ? "rounded-lg rounded-tr-none bg-primary" : "rounded-lg rounded-tl-none bg-secondary");

function StatusMark({
	status,
	onRetry,
	labels,
}: {
	status: MessageStatus;
	onRetry?: () => void;
	labels: MessageProps["labels"];
}) {
	const failed = labels?.failed ?? say("chatMessage.failed");
	const retry = labels?.retry ?? say("chatMessage.retry");
	if (status === "failed")
		return onRetry ? (
			<Named
				as="button"
				type="button"
				onClick={onRetry}
				aria-label={inARow(". ", failed, retry)}
				title={retry}
				className="inline-flex cursor-pointer rounded-full border-0 bg-transparent p-0 text-fg-error-primary focus-visible:shadow-focus-ring focus-visible:outline-none"
			>
				<AlertCircle size={16} />
			</Named>
		) : (
			<span className="inline-flex text-fg-error-primary">
				<AlertCircle size={16} />
				<span className="sr-only">{said(failed)}</span>
			</span>
		);
	const read = status === "read";
	return (
		<span
			className={cx(
				"relative inline-flex h-4",
				read ? "w-5 text-fg-brand-primary" : "w-4 text-fg-quaternary",
			)}
		>
			<Check size={16} />
			{read ? (
				<span className="absolute top-0 left-1">
					<Check size={16} />
				</span>
			) : null}
			<span className="sr-only">
				{said(
					read
						? (labels?.read ?? say("chatMessage.read"))
						: (labels?.unread ?? say("chatMessage.unread")),
				)}
			</span>
		</span>
	);
}

function Reactions({
	reactions,
	onReact,
	labels,
	sent,
}: {
	reactions: MessageReaction[];
	onReact?: (emoji: string) => void;
	labels: MessageProps["labels"];
	sent?: boolean;
}) {
	return (
		<Named
			as="ul"
			aria-label={labels?.reactions ?? say("chatMessage.reactions")}
			className={cx("m-0 flex list-none flex-wrap gap-1 p-0", sent ? "justify-end" : "justify-end")}
		>
			{reactions.map((r) => {
				const count = r.count ?? 1;
				const of = r.label ?? r.emoji;
				const name = labels?.reaction?.(of, count) ?? say("chatMessage.reaction", of, count);
				const pill = cx(
					"inline-flex h-6 items-center gap-1 rounded-full px-2 text-sm font-medium text-secondary shadow-[inset_0_0_0_1px_var(--border-secondary)]",
					r.reacted
						? "bg-brand-primary shadow-[inset_0_0_0_1px_var(--border-brand)]"
						: "bg-primary",
				);
				const content = (
					<>
						<span aria-hidden="true">{r.emoji}</span>
						{count > 1 ? (
							<span aria-hidden="true" className="tabular-nums">
								{count}
							</span>
						) : null}
					</>
				);
				return (
					<li key={r.emoji} className="flex">
						{onReact ? (
							<Named
								as="button"
								type="button"
								aria-label={name}
								aria-pressed={!!r.reacted}
								onClick={() => onReact(r.emoji)}
								className={cx(
									pill,
									"cursor-pointer border-0 hover:bg-primary_hover focus-visible:shadow-focus-ring focus-visible:outline-none",
								)}
							>
								{content}
							</Named>
						) : (
							<span className={pill}>
								{content}
								<span className="sr-only">{said(name)}</span>
							</span>
						)}
					</li>
				);
			})}
		</Named>
	);
}

function ActionsPanel({ actions, name }: { actions: MessageAction[]; name?: string }) {
	return (
		<Named
			as="div"
			role="toolbar"
			aria-label={name ?? say("chatMessage.actions")}
			className="inline-flex gap-0.5 self-end rounded-lg bg-primary-solid p-1 shadow-lg"
		>
			{actions.map((a) => (
				<button
					key={a.label}
					type="button"
					aria-label={a.label}
					title={a.label}
					onClick={a.onClick}
					className="inline-flex cursor-pointer rounded-md border-0 bg-transparent p-1.5 text-fg-quaternary hover:bg-[var(--alpha-white-10)] hover:text-fg-white focus-visible:shadow-focus-ring focus-visible:outline-none [&_svg]:size-4"
				>
					{iconSlot(a.icon, 16)}
				</button>
			))}
		</Named>
	);
}

function LinkCard({ link, preview }: { link: MessageLink; preview: boolean }) {
	return (
		<div className="flex flex-col gap-2">
			{preview && link.image ? (
				<div
					className={cx(
						"relative aspect-[16/9] overflow-hidden rounded-md bg-tertiary",
						PHOTO_FILL,
					)}
				>
					{typeof link.image === "string" ? <img src={link.image} alt="" /> : link.image}
				</div>
			) : null}
			{!preview && (link.title || link.description) ? (
				<div className="flex gap-2 rounded-md bg-primary p-2.5 shadow-[inset_0_0_0_1px_var(--border-secondary)]">
					<span className="mt-0.5 flex flex-none text-fg-quaternary">
						<Link01 size={16} />
					</span>
					<span className="flex min-w-0 flex-col text-sm">
						{link.title ? (
							<span className="truncate font-medium text-secondary">{link.title}</span>
						) : null}
						{link.description ? (
							<span className="truncate text-tertiary">{link.description}</span>
						) : null}
					</span>
				</div>
			) : null}
			<a
				href={link.url}
				className="truncate text-md text-primary underline decoration-1 underline-offset-2 hover:text-brand-secondary focus-visible:rounded-sm focus-visible:shadow-focus-ring focus-visible:outline-none"
			>
				{link.url}
			</a>
		</div>
	);
}

/** Message of a conversation, received (with avatar, on the left) or sent (on the right). */
export function Message({
	author,
	avatar,
	time,
	sent,
	online,
	footer,
	children,
	type = "message",
	reply,
	file,
	audio,
	media,
	link,
	reactions,
	onReact,
	status,
	onRetry,
	actions,
	labels,
	className,
}: MessageProps) {
	let body: ReactNode;
	if (type === "typing") {
		body = (
			<div className={cx(bubble(sent), "px-3 py-2")}>
				<TypingDots text={labels?.typing} />
			</div>
		);
	} else if (type === "reply") {
		body = (
			<div className={cx(bubble(sent), "flex flex-col gap-2 p-1.5")}>
				{reply ? (
					<blockquote className="m-0 truncate rounded-md bg-secondary px-2.5 py-1.5 text-sm text-tertiary shadow-[inset_2px_0_0_var(--border-brand),inset_0_0_0_1px_var(--border-secondary)]">
						{reply}
					</blockquote>
				) : null}
				<div className="px-1.5 pb-1 whitespace-pre-wrap">{children}</div>
			</div>
		);
	} else if (type === "file" && file) {
		body = (
			<FileAttachment
				name={file.name}
				detail={file.size}
				icon={file.icon}
				href={file.href}
				className={cx(bubble(sent), "px-3.5 py-2.5", file.href && "hover:bg-primary_hover")}
			/>
		);
	} else if (type === "audio" && audio) {
		body = (
			<div className={cx(bubble(sent), "px-3 py-2")}>
				<Named
					as={MessageAudioPlayer}
					src={audio.src}
					duration={audio.duration}
					play={labels?.play ?? say("chatMessage.play")}
					pause={labels?.pause ?? say("chatMessage.pause")}
					name={labels?.audio ?? say("chatMessage.audio")}
				/>
			</div>
		);
	} else if (type === "image" && media) {
		body = (
			<figure className="m-0 flex flex-col gap-1.5">
				<div className={cx("overflow-hidden rounded-lg", PHOTO)}>
					{media.node ??
						(media.src ? (
							<img src={media.src} alt={media.alt ?? ""} className="block w-full" />
						) : null)}
				</div>
				{media.name || media.size ? (
					<figcaption className="flex justify-between gap-2 text-sm">
						<span className="truncate font-medium text-secondary">{media.name}</span>
						<span className="flex-none text-tertiary">{media.size}</span>
					</figcaption>
				) : null}
			</figure>
		);
	} else if (type === "video" && media) {
		body = (
			<div className="overflow-hidden rounded-lg bg-primary-solid">
				{media.node ??
					(media.src ? (
						// biome-ignore lint/a11y/useMediaCaption: whoever uses it brings the video; the captions, with <track> in `node`
						<video
							src={media.src}
							poster={media.poster}
							controls
							preload="none"
							aria-label={media.alt}
							className="block w-full"
						/>
					) : null)}
			</div>
		);
	} else if ((type === "link-preview" || type === "link") && link) {
		body = (
			<div className={cx(bubble(sent), "p-2.5")}>
				<LinkCard link={link} preview={type === "link-preview"} />
				{children ? <div className="mt-2 whitespace-pre-wrap">{children}</div> : null}
			</div>
		);
	} else {
		body = <div className={cx(bubble(sent), "px-3 py-2 whitespace-pre-wrap")}>{children}</div>;
	}

	return (
		<div className={cx("flex max-w-[480px] gap-3 font-body", sent && "ml-auto justify-end", className)}>
			{sent ? null : (
				<Avatar
					size="sm"
					status={online ? "online" : undefined}
					{...(avatar ?? { initials: typeof author === "string" ? initialsOf(author) : "?" })}
				/>
			)}
			{/* A photo, a video or a preview has no width of its own; the rest take what they carry */}
			<div
				className={cx(
					"flex min-w-0 flex-col gap-1.5",
					(type === "image" || type === "video" || type === "link-preview") && "flex-1",
				)}
			>
				<div className="flex items-baseline justify-between gap-2">
					<span className="text-sm font-medium text-secondary">
						{sent ? said(author ?? labels?.you ?? say("chatMessage.you")) : author}
					</span>
					<span className="inline-flex items-center gap-1.5 self-center text-xs text-tertiary">
						{time}
						{sent && status ? (
							<StatusMark status={status} onRetry={onRetry} labels={labels} />
						) : null}
					</span>
				</div>
				{body}
				{actions?.length ? <ActionsPanel actions={actions} name={labels?.actions} /> : null}
				{reactions?.length ? (
					<Reactions reactions={reactions} onReact={onReact} labels={labels} sent={sent} />
				) : null}
				{footer ?? null}
			</div>
		</div>
	);
}
