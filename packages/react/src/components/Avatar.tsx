import { User01 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { AvatarPhoto } from "../internal/avatar-photo.js";
import { cx } from "../internal/cx.js";
import { VerifiedSeal } from "../internal/verified-seal.js";
import { es } from "../messages/es.js";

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

// Caja de la insignia del Figma (Status icon, 11008:45024): 10 a 20px, a -2px de la esquina
const BADGE_BOX: Record<AvatarSize, string> = {
	xs: "size-2.5",
	sm: "size-3",
	md: "size-3.5",
	lg: "size-4",
	xl: "size-4.5",
	"2xl": "size-5",
};
// El número del contador: 10px en la caja de 16, como el Figma, y en proporción en el resto
// regula-ignore-all TYP-003: the counter is drawn to fit its avatar, below the smallest step of the scale
const COUNT_TEXT: Record<AvatarSize, string> = {
	xs: "text-[6px]",
	sm: "text-[7px]",
	md: "text-[9px]",
	lg: "text-[10px]",
	xl: "text-[11px]",
	"2xl": "text-[13px]",
};

// color-fijo: borde interior de 0,5px al 16 % negro para que la foto no se funda con el fondo (ficha de Avatar)
const EDGE = "shadow-[inset_0_0_0_0.5px_#00000029]";
// color-fijo: el mismo borde interior bajo el anillo para apilar (ficha de Avatar)
const RING = "shadow-[0_0_0_1.5px_var(--bg-primary),inset_0_0_0_0.5px_#00000029]";

/** Foto o iniciales de una persona en círculo, de 24 a 64px. */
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
	// La insignia ocupa el sitio del punto de estado
	const dot = badge ? undefined : status;
	const statusText = dot ? (labels?.status ?? es[dot]) : undefined;
	const badgeText =
		badge === "verified"
			? (labels?.badge ?? es.verified)
			: badge === "count"
				? (labels?.badge ?? es.notifications(count))
				: labels?.badge;
	const announced = statusText ?? badgeText;
	// Con iniciales y `alt`, el avatar es una imagen con nombre: el estado entra en el nombre
	const named = Boolean(alt && !src);
	const a11y = named ? { role: "img", "aria-label": [alt, announced].filter(Boolean).join(", ") } : {};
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
	return (
		<span
			{...a11y}
			className={cx(
				"relative inline-flex shrink-0 items-center justify-center rounded-full bg-avatar-styles-bg-neutral font-semibold text-(color:--bg-secondary-solid)",
				SIZE[size],
				// Interlineado de la fuente, como la guía: con el de la escala las iniciales bajan un píxel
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
								// El círculo ocupa 14 de los 16 del Figma; con dos cifras crece a lo ancho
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
			{announced && !named ? <span className="sr-only">{announced}</span> : null}
		</span>
	);
}
