import {
	Announcement01,
	Award03,
	Award05,
	Camera01,
	CheckVerified01,
	Code02,
	CpuChip01,
	Diamond01,
	EyeOff,
	Flag01,
	Gift01,
	Gift02,
	Globe01,
	HeartHand,
	Key01,
	Palette,
	PuzzlePiece01,
	ShieldTick,
	ShieldZap,
	Star01,
	Target04,
	Ticket01,
	Tool02,
	Train,
	Trophy01,
	UserCheck01,
	VideoRecorder,
	VolumeX,
	ZapFast,
} from "@untitledui/icons";
import { cx } from "../internal/cx.js";
import { DynIcon, type IconComponent } from "../internal/icon.js";
import { Named } from "../internal/said.js";
import { say } from "../internal/say.js";
import { STREAM_ROOT } from "../internal/stream.js";
import { StreamImage } from "../internal/stream-image.js";
import type { Words } from "../internal/tell.js";

/** The badges that a person can wear in the chat. */
export type ChatBadgeType =
	| "broadcaster"
	| "verified"
	| "mod"
	| "leadMod"
	| "vip"
	| "artist"
	| "sub"
	| "founder"
	| "member"
	| "gifter"
	| "giftLeader"
	| "bits"
	| "bitsLeader"
	| "hype"
	| "charity"
	| "predictions"
	| "moments"
	| "anniversary"
	| "prime"
	| "turbo"
	| "noAudio"
	| "noVideo"
	| "bot"
	| "developer"
	| "extension"
	| "staff"
	| "admin"
	| "globalMod"
	| "ambassador";

/** A badge drawn by the channel. */
export interface ChatBadgeImage {
	/** Square image, at least twice the size it is shown at. */
	src: string;
	/** What the badge says, such as "Suscriptor de 12 meses". */
	title: string;
}

export interface ChatBadgeProps {
	/**
	 * One of the 29 badges. A badge that is not in the list paints nothing.
	 * @default "sub"
	 */
	type?: ChatBadgeType;
	/** The channel's own badge, instead of `type`. Give it a `title`. */
	src?: string;
	/**
	 * Side in px; at least 18 in the chat.
	 * @default 20
	 */
	size?: number;
	/** Replaces the accessible text and that of the `title` ("Streamer", "Moderador", "VIP"…). */
	title?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Badge recipe over the utility scales in dark: background -50, border -200, icon -700. Each one also has its icon, so
// it does not depend on colour alone. Whole classes: Tailwind only generates the ones it sees written.
const TONES = {
	brand: "bg-utility-brand-50 text-utility-brand-700 inset-ring-utility-brand-200",
	emerald: "bg-utility-emerald-50 text-utility-emerald-700 inset-ring-utility-emerald-200",
	pink: "bg-utility-pink-50 text-utility-pink-700 inset-ring-utility-pink-200",
	sky: "bg-utility-sky-50 text-utility-sky-700 inset-ring-utility-sky-200",
	purple: "bg-utility-purple-50 text-utility-purple-700 inset-ring-utility-purple-200",
	orange: "bg-utility-orange-50 text-utility-orange-700 inset-ring-utility-orange-200",
	neutral: "bg-utility-neutral-50 text-utility-neutral-700 inset-ring-utility-neutral-200",
};

const BADGES: Record<ChatBadgeType, { icon: IconComponent; tone: keyof typeof TONES }> = {
	// Channel
	broadcaster: { icon: VideoRecorder, tone: "brand" },
	verified: { icon: CheckVerified01, tone: "brand" },
	mod: { icon: ShieldTick, tone: "emerald" },
	leadMod: { icon: ShieldZap, tone: "emerald" },
	vip: { icon: Ticket01, tone: "pink" },
	artist: { icon: Palette, tone: "pink" },
	// Support
	sub: { icon: Star01, tone: "sky" },
	founder: { icon: Flag01, tone: "sky" },
	member: { icon: UserCheck01, tone: "sky" },
	gifter: { icon: Gift01, tone: "purple" },
	giftLeader: { icon: Gift02, tone: "purple" },
	bits: { icon: Diamond01, tone: "purple" },
	bitsLeader: { icon: Trophy01, tone: "purple" },
	hype: { icon: Train, tone: "purple" },
	charity: { icon: HeartHand, tone: "purple" },
	// Moments
	predictions: { icon: Target04, tone: "orange" },
	moments: { icon: Camera01, tone: "orange" },
	anniversary: { icon: Award03, tone: "orange" },
	// Platform
	prime: { icon: Award05, tone: "neutral" },
	turbo: { icon: ZapFast, tone: "neutral" },
	noAudio: { icon: VolumeX, tone: "neutral" },
	noVideo: { icon: EyeOff, tone: "neutral" },
	bot: { icon: CpuChip01, tone: "neutral" },
	developer: { icon: Code02, tone: "neutral" },
	extension: { icon: PuzzlePiece01, tone: "neutral" },
	staff: { icon: Tool02, tone: "neutral" },
	admin: { icon: Key01, tone: "neutral" },
	globalMod: { icon: Globe01, tone: "neutral" },
	ambassador: { icon: Announcement01, tone: "neutral" },
};

/** Square chat badge, always dark: one of the 29 in the list or the channel's image. */
export function ChatBadge({ type = "sub", src, size = 20, title, className }: ChatBadgeProps) {
	const drawn = (icon: IconComponent, tone: keyof typeof TONES, name: Words) => (
		<Named
			as="span"
			role="img"
			aria-label={name}
			title={name}
			className={cx(
				STREAM_ROOT,
				"inline-flex flex-none items-center justify-center rounded-sm inset-ring",
				TONES[tone],
				className,
			)}
			style={{ width: size, height: size }}
		>
			<DynIcon icon={icon} size={Math.round(size * 0.65)} strokeWidth={2.25} />
		</Named>
	);
	if (src)
		return (
			<StreamImage
				src={src}
				fallback={title ? drawn(Award03, "neutral", title) : null}
				alt={title}
				title={title}
				width={size}
				height={size}
				className={cx("flex-none rounded-sm object-contain", className)}
			/>
		);
	// Own keys only: the type can come from a chat API, and "constructor" is not a badge
	if (!Object.hasOwn(BADGES, type)) return null;
	const b = BADGES[type];
	return drawn(b.icon, b.tone, title ?? say(`chatBadge.${type}`));
}
