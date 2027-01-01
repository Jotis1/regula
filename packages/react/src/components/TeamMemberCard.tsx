import { ArrowUpRight } from "@untitledui/icons";
import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { initialsOf } from "../internal/initials.js";
import { Link } from "../internal/link.js";
import { PHOTO_FILL } from "../internal/photo.js";
import { Avatar } from "./Avatar.js";

export type TeamMemberCardVariant =
	| "simple-left"
	| "simple-left-top"
	| "simple-center"
	| "image-top"
	| "image-left"
	| "image-glass-floating"
	| "image-glass-full-width";

export interface TeamMemberCardProps {
	/** The person's name. */
	name: string;
	/**
	 * Heading level of the name. It only changes the tag, not the look.
	 * @default 3
	 */
	headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
	/** Job title: "Founder and director". */
	role: ReactNode;
	/** A short biography. */
	bio?: ReactNode;
	/** URL of the photo: the avatar in the `simple-*` ones. Without it, the initials. */
	avatar?: string;
	/** The big photo of the `image-*` ones (a node: an `<img>` with its `alt`). */
	image?: ReactNode;
	/** Links to their social networks, with a name (icons from `@jotis-me/assets/logos`). */
	socials?: ReactNode;
	/** With it, the name is a link (and the arrow of the glass panel shows). */
	href?: string;
	/** `_blank` opens the link in another tab, and a screen reader says so. */
	target?: string;
	/**
	 * Whether it has an avatar or a photo, and where the text goes.
	 * - `simple-left`: a round avatar with the text on its right.
	 * - `simple-left-top`: a round avatar with the text below, aligned to the left.
	 * - `simple-center`: a round avatar with the text below, centred.
	 * - `image-top`: a square photo with the text below.
	 * - `image-left`: a square photo with the text on its right, or below in a narrow place.
	 * - `image-glass-floating`: a tall photo with the text over it, in a glass panel apart from the edges.
	 * - `image-glass-full-width`: the same photo, with the glass panel from side to side at the bottom.
	 * @default "simple-left"
	 */
	variant?: TeamMemberCardVariant;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Person of the team (Figma `_Team member`, `1458:240598`): avatar or photo, name, job title, biography and social
 * links, in seven types; the glass ones put the text in a translucent panel over the photo.
 */
export function TeamMemberCard({
	name,
	headingLevel = 3,
	role,
	bio,
	avatar,
	image,
	socials,
	href,
	target,
	variant = "simple-left",
	className,
}: TeamMemberCardProps) {
	const Heading = `h${headingLevel}` as "h3";
	const glass = variant === "image-glass-floating" || variant === "image-glass-full-width";
	const center = variant === "simple-center";
	const nameNode = (
		<Heading
			className={cx(
				"m-0 font-semibold",
				glass ? "text-lg text-white" : "text-md text-primary",
				// The arrow is over the corner of the panel
				glass && href && "pr-8",
			)}
		>
			{href ? (
				<Link href={href} target={target} className="text-inherit no-underline hover:underline">
					{name}
				</Link>
			) : (
				name
			)}
		</Heading>
	);
	const text = (
		<div className={cx("flex min-w-0 flex-col gap-4", center && "items-center text-center")}>
			<div className="flex flex-col">
				{nameNode}
				<p className={cx("m-0 text-md", glass ? "font-semibold text-white" : "text-brand-secondary")}>
					{role}
				</p>
				{bio ? (
					<p className={cx("m-0 mt-2 text-md", glass ? "text-white" : "text-tertiary")}>{bio}</p>
				) : null}
			</div>
			{socials ? (
				<div
					className={cx(
						"flex items-center gap-5",
						glass ? "text-white [&_a]:text-white" : "[&_a]:text-fg-quaternary",
					)}
				>
					{socials}
				</div>
			) : null}
		</div>
	);

	if (variant.startsWith("simple")) {
		const av = <Avatar size="xl" src={avatar} initials={initialsOf(name)} alt="" />;
		return (
			<article
				className={cx(
					"flex font-body wrap-break-word",
					variant === "simple-left" ? "flex-row gap-5" : "flex-col gap-5",
					center && "items-center",
					className,
				)}
			>
				{av}
				{text}
			</article>
		);
	}

	if (glass)
		return (
			<article
				className={cx(
					// `clip` and not `hidden`: with `hidden` the ratio is a fixed height, and a long text could not make it grow
					"relative flex aspect-[3/4] w-full flex-col justify-end overflow-clip font-body wrap-break-word",
					className,
				)}
			>
				<div className={cx("absolute inset-0 bg-tertiary", PHOTO_FILL)}>{image}</div>
				<div
					className={cx(
						"relative flex flex-col gap-3 bg-overlay/60 p-5 backdrop-blur-md",
						variant === "image-glass-floating"
							? "m-4 rounded-2xl shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--fg-white)_30%,transparent)]"
							: "shadow-[inset_0_1px_0_color-mix(in_srgb,var(--fg-white)_30%,transparent)]",
					)}
				>
					{href ? (
						<span aria-hidden="true" className="absolute top-5 right-5 flex text-white">
							<ArrowUpRight size={24} />
						</span>
					) : null}
					{text}
				</div>
			</article>
		);

	return (
		<article className={cx("@container w-full font-body wrap-break-word", className)}>
			{/* Inside the container: an element cannot ask for its own width */}
			<div className={cx("flex flex-col gap-5", variant === "image-left" && "@lg:flex-row @lg:gap-6")}>
				<div
					className={cx(
						"relative aspect-square w-full shrink-0 overflow-hidden bg-tertiary",
						PHOTO_FILL,
						variant === "image-left" && "@lg:w-[46%]",
					)}
				>
					{image}
				</div>
				{text}
			</div>
		</article>
	);
}
