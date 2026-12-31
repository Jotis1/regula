import type { CSSProperties, ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Named } from "../internal/said.js";
import { say } from "../internal/say.js";

/** The thirteen variants of the Figma (`Credit card mockup`, `1291:157837`). */
export type CreditCardVariant =
	| "brand-dark"
	| "brand-light"
	| "gray-dark"
	| "gray-light"
	| "transparent"
	| "transparent-gradient"
	| "transparent-strip"
	| "gray-strip"
	| "gradient-strip"
	| "salmon-strip"
	| "gray-strip-vertical"
	| "gradient-strip-vertical"
	| "salmon-strip-vertical";

export interface CreditCardProps {
	/**
	 * Finish of the card. Its colours are fixed: it is an object, and does not change with the theme.
	 * - `brand-dark`: a dark indigo gradient, with white text.
	 * - `brand-light`: a pale indigo gradient, with dark indigo text.
	 * - `gray-dark`: a gradient from black to grey, with white text.
	 * - `gray-light`: plain light grey with a thin border, and dark text.
	 * - `transparent`: frosted glass with white text, for a dark or coloured background.
	 * - `transparent-gradient`: the same glass, with soft touches of pink and green.
	 * - `transparent-strip`: the same glass, with the lower half dark.
	 * - `gray-strip`: light grey, with the lower half dark.
	 * - `gradient-strip`: a gradient from blue to lilac, with the lower half dark.
	 * - `salmon-strip`: salmon, with the lower half dark.
	 * - `gray-strip-vertical`: dark, with a light grey strip down the right side.
	 * - `gradient-strip-vertical`: dark, with a strip from pink to violet down the right side.
	 * - `salmon-strip-vertical`: dark, with a salmon strip down the right side.
	 * @default "brand-dark"
	 */
	variant?: CreditCardVariant;
	/** Text at the top left, in Bricolage Grotesque. @default "jotis.me" */
	company?: ReactNode;
	/** Cardholder, in capitals. @default "ADMINISTRADOR" */
	holder?: string;
	/** Expiry date, such as "06/29". */
	expiry?: string;
	/** The last four digits: the whole number is never shown. @default "1234" */
	last4?: string;
	/** Payment network as text, at the bottom right. No logos. */
	network?: ReactNode;
	/**
	 * Name for screen readers (an addition to the guide). By default it sums up the data: "Tarjeta Regula terminada en
	 * 4821, titular Arthur Dent, caduca 06/29".
	 */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Inline styles, merged with the component's own. */
	style?: CSSProperties;
}

// Fixed colours from the guide card: the credit card is an object, not part of the interface.
const THEME: Record<
	CreditCardVariant,
	{
		card: string;
		fg: string;
		sub: string;
		edge: boolean;
		darkChip: boolean;
		/** Dark band: at the bottom (the lower half) or on the left (everything except the colour strip on the right). */
		strip?: "bottom" | "left";
	}
> = {
	"brand-dark": {
		card: "bg-[linear-gradient(45deg,#312c85,#432dd7)] shadow-lg",
		fg: "text-[#ffffff]",
		sub: "text-[#ffffffcc]",
		edge: true,
		darkChip: false,
	},
	"brand-light": {
		card: "bg-[linear-gradient(45deg,#c6d2ff,#e0e7ff)] shadow-lg",
		fg: "text-[#312c85]",
		sub: "text-[#432dd7]",
		edge: false,
		darkChip: true,
	},
	"gray-dark": {
		card: "bg-[linear-gradient(45deg,#09090b,#3f3f46)] shadow-lg",
		fg: "text-[#ffffff]",
		sub: "text-[#ffffffcc]",
		edge: true,
		darkChip: false,
	},
	"gray-light": {
		card: "bg-[#f4f4f5] shadow-[var(--shadow-lg),inset_0_0_0_1px_#e4e4e7]",
		fg: "text-[#3f3f46]",
		sub: "text-[#52525c]",
		edge: false,
		darkChip: true,
	},
	transparent: {
		card: "bg-[linear-gradient(135deg,#ffffff47,#ffffff0f)] shadow-lg backdrop-blur-lg",
		fg: "text-[#ffffff]",
		sub: "text-[#ffffffcc]",
		edge: true,
		darkChip: false,
	},
	"transparent-gradient": {
		card: "bg-[radial-gradient(circle_at_20%_25%,#f9c6d966,transparent_45%),radial-gradient(circle_at_40%_75%,#c8f0d266,transparent_45%),linear-gradient(135deg,#ffffff59,#ffffff1a)] shadow-lg backdrop-blur-lg",
		fg: "text-[#ffffff]",
		sub: "text-[#ffffffcc]",
		edge: true,
		darkChip: false,
	},
	"transparent-strip": {
		card: "bg-[linear-gradient(135deg,#ffffff8c,#ffffff33)] shadow-lg backdrop-blur-lg",
		fg: "text-[#ffffff]",
		sub: "text-[#ffffffcc]",
		edge: true,
		darkChip: false,
		strip: "bottom",
	},
	"gray-strip": {
		card: "bg-[#f4f4f5] shadow-lg",
		fg: "text-[#3f3f46]",
		sub: "text-[#71717b]",
		edge: false,
		darkChip: true,
		strip: "bottom",
	},
	"gradient-strip": {
		card: "bg-[linear-gradient(180deg,#a5c0ee,#cfc3ef)] shadow-lg",
		fg: "text-[#3f3f46]",
		sub: "text-[#ffffffcc]",
		edge: false,
		darkChip: false,
		strip: "bottom",
	},
	"salmon-strip": {
		card: "bg-[#f2d8cf] shadow-lg",
		fg: "text-[#3f3f46]",
		sub: "text-[#ffffffcc]",
		edge: false,
		darkChip: true,
		strip: "bottom",
	},
	"gray-strip-vertical": {
		card: "bg-[#f4f4f5] shadow-lg",
		fg: "text-[#ffffff]",
		sub: "text-[#9f9fa9]",
		edge: false,
		darkChip: false,
		strip: "left",
	},
	"gradient-strip-vertical": {
		card: "bg-[linear-gradient(180deg,#fbc2eb,#a18cd1)] shadow-lg",
		fg: "text-[#ffffff]",
		sub: "text-[#ffffffcc]",
		edge: false,
		darkChip: false,
		strip: "left",
	},
	"salmon-strip-vertical": {
		card: "bg-[#f2d8cf] shadow-lg",
		fg: "text-[#ffffff]",
		sub: "text-[#ffffffcc]",
		edge: false,
		darkChip: false,
		strip: "left",
	},
};

// The band of the `*-strip` variants: the gray 800 of the Figma
const STRIP = "bg-[#27272a]";

// Edge: white gradient border (0.5 → 0.08) clipped to the 1px ring
const EDGE: CSSProperties = {
	padding: 1,
	background: "linear-gradient(135deg, #ffffff80, #ffffff14)",
	mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
	WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
	WebkitMaskComposite: "xor",
};

function Contactless({ className }: { className: string }) {
	return (
		<svg
			aria-hidden="true"
			width={20}
			height={20}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			className={className}
		>
			<path d="M8.5 8.5a5 5 0 0 1 0 7" />
			<path d="M12 6a8.5 8.5 0 0 1 0 12" />
			<path d="M15.5 3.5a12 12 0 0 1 0 17" />
		</svg>
	);
}

/**
 * Mockup of a payment card (316×190, or narrower if it does not fit) for payment methods, onboarding or screenshots. It
 * is an image with a name.
 */
export function CreditCard({
	variant = "brand-dark",
	company = "jotis.me",
	holder = "ADMINISTRADOR",
	expiry,
	last4 = "1234",
	network,
	className,
	style,
	...rest
}: CreditCardProps) {
	const t = THEME[variant];
	const last = String(last4).slice(-4);
	const label =
		rest["aria-label"] ??
		say("creditCard", {
			company: typeof company === "string" ? company : undefined,
			last4: last,
			holder,
			expiry,
		});
	return (
		<Named
			as="div"
			role="img"
			aria-label={label}
			className={cx(
				"relative isolate flex h-[190px] w-[316px] max-w-full shrink-0 flex-col overflow-hidden rounded-2xl py-4 pr-4 pl-5 font-body [print-color-adjust:exact]",
				t.card,
				t.fg,
				className,
			)}
			style={style}
		>
			{t.edge ? (
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
					style={EDGE}
				/>
			) : null}
			{t.strip ? (
				<span
					aria-hidden="true"
					data-strip={t.strip}
					className={cx(
						"pointer-events-none absolute -z-10",
						STRIP,
						t.strip === "bottom" ? "inset-x-0 top-1/2 bottom-0" : "inset-y-0 left-0 right-[88px]",
					)}
				/>
			) : null}
			<div className="flex items-start justify-between">
				<span
					className={cx(
						"font-display text-md font-semibold tracking-[-0.01em]",
						// Up to 8px before the band of colour
						t.strip === "left" && "max-w-[calc(100%-80px)] truncate",
					)}
				>
					{company}
				</span>
				<Contactless className={t.sub} />
			</div>
			<div
				className={cx(
					"mt-3.5 h-7 w-9 rounded-md",
					t.darkChip
						? "bg-[linear-gradient(135deg,#0000001f,#0000000a)] shadow-[inset_0_0_0_1px_#00000014]"
						: "bg-[linear-gradient(135deg,#ffffff8c,#ffffff26)] shadow-[inset_0_0_0_1px_#ffffff59]",
				)}
			/>
			<div
				className={cx(
					"mt-auto flex items-end gap-3",
					t.strip === "bottom" && "text-[#ffffff]",
					t.strip === "left" && "mr-[84px]",
				)}
			>
				<div className="flex min-w-0 flex-1 flex-col gap-0.5">
					<div
						className={cx(
							"flex justify-between gap-2 text-xs font-semibold tracking-[0.05em]",
							t.strip === "bottom" ? "text-[#ffffff]" : t.sub,
						)}
					>
						<span className="truncate uppercase">{holder}</span>
						{expiry ? <span>{expiry}</span> : null}
					</div>
					<span className="text-md font-medium tracking-[0.06em] whitespace-nowrap tabular-nums">
						{/* Beside the vertical band there is no room for the sixteen figures and the network */}
						{/* regula-ignore CMP-017: the number of a drawn card, not a secret to copy */}
						{t.strip === "left" ? "••" : "•••• •••• ••••"} {last}
					</span>
				</div>
				{network ? (
					<span className="rounded-md bg-[#ffffff1a] px-2 py-1 text-sm/6 font-bold italic">
						{network}
					</span>
				) : null}
			</div>
		</Named>
	);
}
