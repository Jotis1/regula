import { User01 } from "@untitledui/icons";
import type { ElementType, ReactNode } from "react";
import { AvatarPhoto } from "../internal/avatar-photo.js";
import { cx } from "../internal/cx.js";
import { Named } from "../internal/said.js";
import { said, say } from "../internal/say.js";
import { inARow } from "../internal/tell.js";
import { VerifiedSeal } from "../internal/verified-seal.js";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type AvatarStatus = "online" | "offline";
export type AvatarBadge = "verified" | "count" | "company";

export interface AvatarProps {
	/** Photo. If it does not load, the initials show. Without `src` or `initials`, the user icon. */
	src?: string;
	/** Alternative text of the photo, or accessible name of the initials. */
	alt?: string;
	/** Letters shown when there is no image: the first two, or a whole "+3". */
	initials?: string;
	/** Diameter: `xs` 24 - `sm` 32 - `md` 40 - `lg` 48 - `xl` 56 - `2xl` 64. */
	size?: AvatarSize;
	/** Status dot at the bottom right. */
	status?: AvatarStatus;
	/** `bg-primary` ring for stacking avatars. */
	ring?: boolean;
	/**
	 * Badge in the corner, in the place of the status dot (if you pass both, the badge is painted): `verified` blue
	 * seal with a tick - `count` number on red (`count`) - `company` logo of the company (`company`). It measures 10 to
	 * 20px depending on `size` and sticks out 2px.
	 */
	badge?: AvatarBadge;
	/** Number for `badge="count"`. From 100 it reads "99+", and with 0 there is no badge. */
	count?: number;
	/**
	 * Logo for `badge="company"`: the URL of an image or a node, such as a logo from `@jotis-me/assets/logos`, which
	 * stretches to the circle.
	 */
	company?: string | ReactNode;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** What a screen reader says of the status. By default, "En línea" or "Desconectado". */
		status?: string;
		/** What a screen reader says of the badge. By default, "Verificado" or "3 notificaciones", and nothing for a company logo. */
		badge?: string;
	};
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const SIZE: Record<AvatarSize, string> = {
	xs: "size-6 text-xs",
	sm: "size-8 text-sm",
	md: "size-10 text-md",
	lg: "size-12 text-lg",
	xl: "size-14 text-xl",
	"2xl": "size-16 text-display-xs",
};
const ICON_SIZE: Record<AvatarSize, number> = { xs: 16, sm: 20, md: 24, lg: 28, xl: 32, "2xl": 32 };

// Box of the badge in the Figma (Status icon, 11008:45024): 10 to 20px, at -2px from the corner
const BADGE_BOX: Record<AvatarSize, string> = {
	xs: "size-2.5",
	sm: "size-3",
	md: "size-3.5",
	lg: "size-4",
	xl: "size-4.5",
	"2xl": "size-5",
};
// The number of the counter: 10px in the box of 16, as in the Figma, and in proportion in the rest
// regula-ignore-all TYP-003: the counter is drawn to fit its avatar, below the smallest step of the scale
const COUNT_TEXT: Record<AvatarSize, string> = {
	xs: "text-[6px]",
	sm: "text-[7px]",
	md: "text-[9px]",
	lg: "text-[10px]",
	xl: "text-[11px]",
	"2xl": "text-[13px]",
};

// color-fijo: inner border of 0.5px in 16 % black so that the photo does not blend into the background (Avatar card)
const EDGE = "shadow-[inset_0_0_0_0.5px_#00000029]";
// color-fijo: the same inner border under the ring for stacking (Avatar card)
const RING = "shadow-[0_0_0_1.5px_var(--bg-primary),inset_0_0_0_0.5px_#00000029]";

/** Photo or initials of a person in a circle, from 24 to 64px. */
export function Avatar({
	src,
	alt,
	initials,
	size = "md",
	status,
	ring,
	badge: asked,
	count = 0,
	company,
	labels,
	className,
}: AvatarProps) {
	// Nothing to count is not a badge
	const badge = asked === "count" && count <= 0 ? undefined : asked;
	// The badge takes the place of the status dot
	const dot = badge ? undefined : status;
	const statusText = dot ? (labels?.status ?? say(dot)) : undefined;
	const badgeText =
		badge === "verified"
			? (labels?.badge ?? say("verified"))
			: badge === "count"
				? (labels?.badge ?? say("notifications", count))
				: labels?.badge;
	const announced = statusText ?? badgeText;
	// With initials and `alt`, the avatar is an image with a name: the status goes into the name
	const named = Boolean(alt && !src);
	const a11y = named
		? { role: "img", "aria-label": alt && announced ? inARow(", ", alt, announced) : alt }
		: {};
	// By letters, so that an emoji is not cut in half
	const letters = initials?.startsWith("+")
		? initials
		: Array.from(initials ?? "")
				.slice(0, 2)
				.join("");
	const drawn = letters ? (
		<span aria-hidden={alt ? true : undefined}>{letters}</span>
	) : (
		<User01 size={ICON_SIZE[size]} />
	);
	const Root = (named ? Named : "span") as ElementType;
	return (
		<Root
			{...(named ? { as: "span", ...a11y } : undefined)}
			className={cx(
				"relative inline-flex shrink-0 items-center justify-center rounded-full bg-avatar-styles-bg-neutral font-semibold text-(color:--bg-secondary-solid)",
				SIZE[size],
				// Line height of the font, as in the guide: with that of the scale the initials drop one pixel
				"leading-[normal]",
				ring ? RING : EDGE,
				className,
			)}
		>
			{src ? (
				<AvatarPhoto
					src={src}
					alt={alt}
					className="size-full rounded-[inherit] object-cover"
					fallback={drawn}
				/>
			) : (
				drawn
			)}
			{dot ? (
				<span
					aria-hidden="true"
					className={cx(
						"absolute right-0 bottom-0 size-[30%] min-h-1.5 min-w-1.5 rounded-full shadow-[0_0_0_1.5px_var(--bg-primary)]",
						dot === "online" ? "bg-fg-success-secondary" : "bg-fg-quaternary",
					)}
				/>
			) : null}
			{badge ? (
				<span
					aria-hidden="true"
					className={cx(
						// A count that is wider grows to the left
						"absolute -right-0.5 -bottom-0.5 flex justify-end",
						BADGE_BOX[size],
					)}
				>
					{badge === "verified" ? (
						<VerifiedSeal />
					) : badge === "count" ? (
						<span
							className={cx(
								// The circle takes 14 of the 16 of the Figma; with two figures it grows in width
								"m-auto flex h-[87.5%] shrink-0 min-w-[87.5%] items-center justify-center rounded-full border-[1.5px] border-(--bg-primary) bg-fg-error-secondary font-body font-bold text-fg-white tabular-nums",
								// One figure is a circle; from two, a pill with room at its sides
								count > 9 ? "px-[0.3em]" : "px-px",
								COUNT_TEXT[size],
								"leading-none",
							)}
						>
							{count > 99 ? "99+" : count}
						</span>
					) : typeof company === "string" ? (
						<img
							src={company}
							alt=""
							className="size-full rounded-full border-[1.5px] border-(--bg-primary) object-cover"
						/>
					) : company ? (
						<span className="flex size-full overflow-hidden rounded-full border-[1.5px] border-(--bg-primary) bg-primary [&>*]:size-full">
							{company}
						</span>
					) : null}
				</span>
			) : null}
			{announced && !named ? <span className="sr-only">{said(announced)}</span> : null}
		</Root>
	);
}
