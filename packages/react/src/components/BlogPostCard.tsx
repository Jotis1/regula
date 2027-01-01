import { ArrowUpRight } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { initialsOf } from "../internal/initials.js";
import { Link } from "../internal/link.js";
import { PHOTO_FILL } from "../internal/photo.js";
import { said, say } from "../internal/say.js";
import { Avatar } from "./Avatar.js";
import { Badge, type BadgeColor } from "./Badge.js";
import { BadgeGroup } from "./BadgeGroup.js";

export type BlogPostCardVariant = "simple" | "card";
/** What goes with the title of a `BlogPostCard`. */
export type BlogPostCardMeta = "category" | "read-time" | "tags" | "overlay";

export interface BlogPostCardProps {
	/** The post. The title is the link and the whole card responds to the click. */
	href: string;
	/** `_blank` opens the link in another tab, and a screen reader says so. */
	target?: string;
	/** The post title. */
	title: ReactNode;
	/**
	 * Heading level of the title. It only changes the tag, not the look.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** A short summary of the post. */
	description?: ReactNode;
	/** The cover image (the package brings no photos). */
	image?: ReactNode;
	/** Category: "Design". */
	category?: ReactNode;
	/** Reading time, with `meta="read-time"`: "8 min read". */
	readTime?: ReactNode;
	/** Who wrote it and when: their name, the date and, optionally, their avatar. */
	author?: {
		name: string;
		/** URL of the photo; without it, the initials. */
		avatar?: string;
		date: ReactNode;
	};
	/** Coloured tags, with `meta="tags"`. */
	tags?: { label: ReactNode; color?: BadgeColor }[];
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Text of the link with `meta="overlay"`. @default "Leer la entrada" */
		read?: string;
	};
	/**
	 * Whether it has a box.
	 * - `simple`: the photo and the text, loose on the page.
	 * - `card`: everything in a card with a border.
	 * @default "simple"
	 */
	variant?: BlogPostCardVariant;
	// Figma `Blog post card`: 01, 02, 03 and 04, in this order
	/**
	 * What goes with the title.
	 * - `category`: the category above the title, and the author below. The usual one.
	 * - `read-time`: a badge above the title with the category and the reading time, and the author below.
	 * - `tags`: the author and the date above the title, and coloured tags below.
	 * - `overlay`: the author and the category over the photo, and a link to read the post.
	 * @default "category"
	 */
	meta?: BlogPostCardMeta;
	/**
	 * `horizontal` with the image on the left; in a container of less than 576 px, vertical, as in the Figma on mobile.
	 * @default "vertical"
	 */
	orientation?: "vertical" | "horizontal";
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Blog post card (Figma `Blog post card`, `1390:58`): image, category, title with its arrow, summary and author, loose
 * or in a card, and vertical or horizontal.
 */
export function BlogPostCard({
	href,
	target,
	title,
	headingLevel = 3,
	description,
	image,
	category,
	readTime,
	author,
	tags,
	labels,
	variant = "simple",
	meta = "category",
	orientation = "vertical",
	className,
}: BlogPostCardProps) {
	const Heading = `h${headingLevel}` as "h3";
	const card = variant === "card";
	const horizontal = orientation === "horizontal";
	const authorRow = author ? (
		<div className="flex items-center gap-2">
			<Avatar size="md" src={author.avatar} initials={initialsOf(author.name)} alt="" />
			<div className="flex flex-col text-sm">
				<span className="font-semibold text-primary">{author.name}</span>
				<span className="text-tertiary">{author.date}</span>
			</div>
		</div>
	) : null;

	const over =
		meta === "overlay" && (author || category) ? (
			<div className="absolute inset-x-0 bottom-0 flex items-start justify-between gap-4 bg-overlay/60 px-5 pt-6 pb-5 text-sm font-semibold text-white backdrop-blur-[6px]">
				{author ? (
					<div className="flex min-w-0 flex-col">
						<span>{author.name}</span>
						<span className="font-normal">{author.date}</span>
					</div>
				) : null}
				{category ? <span>{category}</span> : null}
			</div>
		) : null;

	const media = image ? (
		<div
			className={cx(
				"relative shrink-0 overflow-hidden bg-tertiary",
				PHOTO_FILL,
				card
					? cx("rounded-t-2xl", horizontal && "@xl:rounded-tr-none @xl:rounded-bl-2xl")
					: "rounded-2xl",
				horizontal ? "@xl:aspect-auto @xl:w-[48%] aspect-[3/2] w-full" : "aspect-[3/2] w-full",
			)}
		>
			{image}
			{over}
		</div>
	) : null;

	// Without a photo, what `overlay` says over it goes with the text
	const bare = meta === "overlay" && !image;
	const eyebrow =
		(meta === "category" || bare) && category ? (
			<p className="m-0 text-sm font-semibold text-brand-secondary">{category}</p>
		) : meta === "read-time" && (category || readTime) ? (
			<BadgeGroup badge={category} color="brand" size="md" className="self-start">
				{readTime}
			</BadgeGroup>
		) : meta === "tags" && author ? (
			<p className="m-0 text-sm font-semibold text-brand-secondary">
				{author.name} • {author.date}
			</p>
		) : null;

	return (
		<article
			className={cx(
				"@container relative flex w-full font-body wrap-break-word",
				card && "rounded-2xl bg-primary shadow-[inset_0_0_0_1px_var(--border-secondary)]",
				className,
			)}
		>
			<div
				className={cx(
					"flex w-full flex-col",
					horizontal && "@xl:flex-row",
					card ? "" : "gap-4",
					!card && horizontal && "@xl:gap-6",
				)}
			>
				{media}
				<div className={cx("flex min-w-0 flex-1 flex-col gap-5", card && "p-6")}>
					<div className="flex flex-col gap-2">
						{eyebrow}
						<div className="flex flex-col gap-1">
							<Heading className="m-0 flex items-start justify-between gap-4 text-lg font-semibold text-primary text-balance">
								<Link
									href={href}
									target={target}
									className="min-w-0 text-inherit no-underline after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:shadow-focus-ring"
								>
									{title}
								</Link>
								{meta === "overlay" ? null : (
									<span
										aria-hidden="true"
										className="flex shrink-0 pt-1 text-fg-quaternary"
									>
										<ArrowUpRight size={20} />
									</span>
								)}
							</Heading>
							{description ? (
								<p
									className={cx(
										"m-0 text-md text-tertiary",
										horizontal ? "line-clamp-2" : "line-clamp-3",
									)}
								>
									{description}
								</p>
							) : null}
						</div>
					</div>
					{meta === "category" || meta === "read-time" || bare ? authorRow : null}
					{meta === "tags" && tags?.length ? (
						<ul className="m-0 flex list-none flex-wrap gap-2 p-0">
							{tags.map((t, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: fixed tags; they can be nodes
								<li key={i}>
									<Badge size="md" color={t.color ?? "brand"}>
										{t.label}
									</Badge>
								</li>
							))}
						</ul>
					) : null}
					{meta === "overlay" ? (
						<span
							aria-hidden="true"
							className="flex items-center gap-2 text-md font-semibold text-brand-secondary"
						>
							{said(labels?.read ?? say("readPost"))}
							<ArrowUpRight size={20} />
						</span>
					) : null}
				</div>
			</div>
		</article>
	);
}
