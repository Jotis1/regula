import { User01 } from "@untitledui/icons";
import { AvatarPhoto } from "../internal/avatar-photo.js";
import { cx } from "../internal/cx.js";
import { VerifiedSeal } from "../internal/verified-seal.js";
import { es } from "../messages/es.js";

export type AvatarProfilePhotoSize = "sm" | "md" | "lg";

export interface AvatarProfilePhotoProps {
	/** URL of the photo. Without it, or if it does not load, the initials or the user icon. */
	src?: string;
	/**
	 * Name of the person: alternative text of the photo or accessible name of the initials. Without it, it is
	 * decorative.
	 */
	alt?: string;
	/** One or two letters, in Bricolage Grotesque. */
	initials?: string;
	/**
	 * Side: `sm` 72 - `md` 96 - `lg` 160, with its white edge and its shadow.
	 * @default "md"
	 */
	size?: AvatarProfilePhotoSize;
	/** Verified seal at the bottom right. */
	verified?: boolean;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** What a screen reader says of the seal. @default "Verificado" */
		verified?: string;
	};
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const BOX: Record<AvatarProfilePhotoSize, string> = {
	sm: "size-18 p-[3px]",
	md: "size-24 p-1",
	lg: "size-40 p-1.5",
};
const TEXT: Record<AvatarProfilePhotoSize, string> = {
	sm: "text-display-xs tracking-[-0.02em]",
	md: "text-display-md tracking-[-0.02em]",
	lg: "text-display-xl tracking-[-0.02em]",
};
const ICON: Record<AvatarProfilePhotoSize, number> = { sm: 32, md: 40, lg: 64 };
const SEAL: Record<AvatarProfilePhotoSize, string> = {
	sm: "right-0.5 bottom-0.5 size-5",
	md: "right-1 bottom-1 size-6",
	lg: "right-2 bottom-2 size-8",
};

/**
 * Foto de perfil grande, con el filo blanco y la sombra del Figma (`Avatar profile photo`, `1217:108477`), para
 * cabeceras de perfil y de cuenta. Con foto, iniciales o el icono de usuario, y el sello de verificado.
 */
export function AvatarProfilePhoto({
	src,
	alt,
	initials,
	size = "md",
	verified,
	labels,
	className,
}: AvatarProfilePhotoProps) {
	const verifiedLabel = labels?.verified ?? es.verified;
	// Con iniciales y nombre, el conjunto es una imagen con nombre (y el sello entra en él)
	const named = Boolean(alt && !src);
	const a11y = named
		? {
				role: "img",
				"aria-label": [alt, verified ? verifiedLabel : undefined].filter(Boolean).join(", "),
			}
		: {};
	const drawn = initials ? (
		<span aria-hidden={alt ? true : undefined} className={cx("font-display font-semibold", TEXT[size])}>
			{initials}
		</span>
	) : (
		<User01 size={ICON[size]} />
	);
	return (
		<span
			{...a11y}
			className={cx(
				"relative inline-flex shrink-0 rounded-full bg-primary shadow-[inset_0_0_0_1px_var(--border-secondary_alt)]",
				BOX[size],
				className,
			)}
		>
			<span className="flex size-full items-center justify-center overflow-hidden rounded-full bg-tertiary text-quaternary shadow-[var(--shadow-2xl),inset_0_0_0_1px_var(--border-secondary_alt)] [&_svg]:text-fg-quaternary">
				{src ? (
					<AvatarPhoto src={src} alt={alt} className="size-full object-cover" fallback={drawn} />
				) : (
					drawn
				)}
			</span>
			{verified ? (
				<span className={cx("absolute flex", SEAL[size])}>
					<VerifiedSeal />
					{named ? null : <span className="sr-only">{verifiedLabel}</span>}
				</span>
			) : null}
		</span>
	);
}
