import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { initialsOf } from "../internal/initials.js";
import { said, say } from "../internal/say.js";
import { Avatar, type AvatarProps } from "./Avatar.js";
import { FileAttachment } from "./FileAttachment.js";
import { Tag } from "./Tag.js";

/** What goes under the text of an item: tags, a file or a quoted text. */
export type ActivitySupporting =
	| {
			/**
			 * What goes under the text.
			 * - `tags`: a row of tags, one per text.
			 * - `file`: an attached file, with its icon, name and size.
			 * - `text`: a text in a box, such as a reply or a quote.
			 */
			type: "tags";
			/** One tag per text. */
			tags: string[];
	  }
	| {
			type: "file";
			/** The name of the file. */
			name: ReactNode;
			/** "720 KB". */
			size?: ReactNode;
			/**
			 * Icon of the file, such as `<FileIcon type="pdf" />` from `@untitledui/file-icons`. By default, a generic
			 * icon.
			 */
			icon?: ReactNode;
	  }
	| {
			type: "text";
			/** Text in a box, such as a reply or a quote. */
			text: ReactNode;
	  };

/** Something that happened: who, when and what. */
export interface ActivityItem {
	/** Who did it. Shown in bold before the action. */
	author: ReactNode;
	/** By default, the author's initials. */
	avatar?: AvatarProps;
	/** When it happened, as text (`2 hours ago`). */
	time?: ReactNode;
	/** Username under the author (`@lana`), in the `messages` type. */
	handle?: ReactNode;
	/**
	 * What happened. It takes `<strong>` to highlight the object. In the `messages` type it is the message and goes in
	 * a bubble.
	 */
	text: ReactNode;
	/** Attachment, tags… under the text. */
	content?: ReactNode;
	/** Supporting element under the text or, in the `messages` type, in its place: tags, a file or a quoted text. */
	supporting?: ActivitySupporting;
	/** `fg-success-secondary` dot on the right. */
	unread?: boolean;
	/** Online status dot on the avatar. */
	online?: boolean;
}

export type ActivityDivider = "line" | "connector" | "none";

export interface ActivityFeedProps {
	/** The events, newest first. */
	items: ActivityItem[];
	/**
	 * How the items are separated: `line` with a line between them, `connector` with a vertical line between avatars
	 * (history of an item) and `none` with nothing.
	 * @default "line"
	 */
	divider?: ActivityDivider;
	/**
	 * What the list tells.
	 * - `notifications`: who did what, as plain text under the name. For a history or an inbox.
	 * - `messages`: what people wrote, each text in a bubble under its author and `handle`.
	 * @default "notifications"
	 */
	type?: "notifications" | "messages";
	/**
	 * Avatar of 40px (`md`) or 32px (`sm`).
	 * @default "md"
	 */
	size?: "sm" | "md";
	/** Texts the component brings, to replace them. */
	labels?: { unread?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

function Supporting({ item }: { item: ActivitySupporting }) {
	if (item.type === "tags") {
		return (
			<ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
				{item.tags.map((t) => (
					<li key={t} className="max-w-full min-w-0">
						<Tag size="md">{t}</Tag>
					</li>
				))}
			</ul>
		);
	}
	if (item.type === "file") {
		return <FileAttachment name={item.name} detail={item.size} icon={item.icon} />;
	}
	return (
		<div className="rounded-lg border border-secondary bg-primary_alt p-3 text-sm text-secondary">
			{item.text}
		</div>
	);
}

/** Chronological list of what has happened: who did what and when. */
export function ActivityFeed({
	items,
	divider = "line",
	type = "notifications",
	size = "md",
	labels,
	className,
}: ActivityFeedProps) {
	const joined = divider === "connector";
	const messages = type === "messages";
	return (
		<ol
			className={cx(
				"m-0 flex max-w-[420px] list-none flex-col p-0 font-body",
				joined
					? "gap-0"
					: divider === "none"
						? "gap-4"
						: "gap-4 [&>li+li]:border-t [&>li+li]:border-secondary [&>li+li]:pt-4",
				className,
			)}
		>
			{items.map((it, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: fixed chronological list; the authors repeat
				<li key={i} className="flex gap-3">
					<div className="flex flex-col items-center gap-1">
						<Avatar
							size={size}
							status={it.online ? "online" : undefined}
							{...(it.avatar ?? {
								initials: typeof it.author === "string" ? initialsOf(it.author) : "?",
							})}
						/>
						{joined && i < items.length - 1 ? (
							<span
								aria-hidden="true"
								className="mb-1 min-h-4 w-0.5 flex-1 rounded-xs bg-[var(--border-secondary)]"
							/>
						) : null}
					</div>
					<div
						className={cx(
							"relative flex min-w-0 flex-1 flex-col wrap-anywhere",
							messages ? "gap-3" : "gap-0.5",
							"pr-4",
							joined && "pb-8",
						)}
					>
						{messages ? (
							<>
								<div className="flex flex-col">
									<div className="flex items-center gap-2">
										<span className="text-sm font-medium text-secondary">
											{it.author}
										</span>
										{it.time ? (
											<span className="text-xs wrap-normal text-tertiary">
												{it.time}
											</span>
										) : null}
									</div>
									{it.handle ? (
										<span className="text-sm text-tertiary">{it.handle}</span>
									) : null}
								</div>
								{it.supporting ? (
									<Supporting item={it.supporting} />
								) : (
									<div className="rounded-tr-lg rounded-b-lg border border-secondary bg-primary_alt p-3 text-sm text-secondary">
										{it.text}
									</div>
								)}
							</>
						) : (
							<>
								<div className="flex items-baseline gap-2">
									<span className="text-sm font-semibold text-secondary">{it.author}</span>
									{it.time ? (
										<span className="text-xs wrap-normal text-tertiary">{it.time}</span>
									) : null}
								</div>
								<div className="text-sm text-tertiary [&_b]:font-semibold [&_b]:text-secondary [&_strong]:font-semibold [&_strong]:text-secondary">
									{it.text}
								</div>
								{it.supporting ? (
									<div className="mt-2">
										<Supporting item={it.supporting} />
									</div>
								) : null}
							</>
						)}
						{it.content ? <div className="mt-2">{it.content}</div> : null}
						{it.unread ? (
							<span className="absolute top-1.5 right-0 size-2 rounded-full bg-fg-success-secondary">
								<span className="sr-only">{said(labels?.unread ?? say("unread"))}</span>
							</span>
						) : null}
					</div>
				</li>
			))}
		</ol>
	);
}
