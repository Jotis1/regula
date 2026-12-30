import { ArrowRight } from "@untitledui/icons";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Link } from "../internal/link.js";
import { isText } from "../internal/removable.js";

export type BadgeGroupColor = "gray" | "brand" | "error" | "warning" | "success";
export type BadgeGroupVariant = "pill" | "modern";
export type BadgeGroupSize = "md" | "lg";

interface Base {
	/** Text of the badge inside: one or two words ("New", "Version 4.0"). */
	badge: ReactNode;
	/** The message, on one line. */
	children: ReactNode;
	/**
	 * Colour of the utility scale. In `modern` it only colours the dot.
	 * @default "brand"
	 */
	color?: BadgeGroupColor;
	/**
	 * Its shape and its background.
	 * - `pill`: round ends, on a tint of its colour.
	 * - `modern`: slightly rounded corners, neutral with a shadow, and a dot with the colour.
	 * @default "pill"
	 */
	variant?: BadgeGroupVariant;
	/**
	 * Side of the badge: before or after the message.
	 * @default "leading"
	 */
	badgePosition?: "leading" | "trailing";
	/**
	 * `md` text of 12 - `lg` text of 14.
	 * @default "md"
	 */
	size?: BadgeGroupSize;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

type AsStatic = {
	/** Where it goes: with it, it is a link that ends in an arrow. */
	href?: undefined;
	/** With it, it is a button that ends in an arrow. */
	onClick?: undefined;
};
type AsButton = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
	/** Where it goes: with it, it is a link that ends in an arrow. */
	href?: undefined;
	/** With it, it is a button that ends in an arrow. */
	onClick: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
};
type AsLink = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
	/** Where it goes: with it, it is a link that ends in an arrow. */
	href: string;
};

export type BadgeGroupProps = Base & (AsStatic | AsButton | AsLink);

interface Palette {
	/** Container of the `pill`: background, text, edge and the background while the pointer is over it. */
	pill: string;
	/** Background of the `pill` while the pointer is over it. */
	hover: string;
	/** Badge inside the `pill`. */
	badge: string;
	/** Dot of the `modern`. */
	dot: string;
}

// Whole classes, not composed ones: Tailwind only generates the ones it finds written.
const COLOR: Record<BadgeGroupColor, Palette> = {
	gray: {
		pill: "bg-utility-neutral-50 text-utility-neutral-700 inset-ring-utility-neutral-200",
		hover: "hover:bg-utility-neutral-100",
		badge: "text-utility-neutral-700 inset-ring-utility-neutral-200",
		dot: "bg-utility-neutral-500",
	},
	brand: {
		pill: "bg-utility-brand-50 text-utility-brand-700 inset-ring-utility-brand-200",
		hover: "hover:bg-utility-brand-100",
		badge: "text-utility-brand-700 inset-ring-utility-brand-200",
		dot: "bg-utility-brand-500",
	},
	error: {
		pill: "bg-utility-red-50 text-utility-red-700 inset-ring-utility-red-200",
		hover: "hover:bg-utility-red-100",
		badge: "text-utility-red-700 inset-ring-utility-red-200",
		dot: "bg-utility-red-500",
	},
	warning: {
		pill: "bg-utility-yellow-50 text-utility-yellow-700 inset-ring-utility-yellow-200",
		hover: "hover:bg-utility-yellow-100",
		badge: "text-utility-yellow-700 inset-ring-utility-yellow-200",
		dot: "bg-utility-yellow-500",
	},
	success: {
		pill: "bg-utility-green-50 text-utility-green-700 inset-ring-utility-green-200",
		hover: "hover:bg-utility-green-100",
		badge: "text-utility-green-700 inset-ring-utility-green-200",
		dot: "bg-utility-green-500",
	},
};

// Paddings of the Figma (node 1046:8088): the side of the badge is tighter than that of the message
const PAD: Record<"leading" | "trailing", Record<BadgeGroupSize, string>> = {
	leading: { md: "py-1 pl-1 pr-2", lg: "py-1 pl-1 pr-2.5" },
	trailing: { md: "py-1 pl-2.5 pr-1", lg: "py-1 pl-3 pr-1" },
};
const BADGE_PAD: Record<BadgeGroupSize, string> = { md: "px-2 py-0.5", lg: "px-2.5 py-0.5" };

/**
 * A badge inside another with a message: it tells of something new or of a status and, with `href` or `onClick`, takes
 * you to see it. With an action it ends in an arrow.
 */
export function BadgeGroup({
	badge,
	children,
	color = "brand",
	variant = "pill",
	badgePosition = "leading",
	size = "md",
	className,
	...rest
}: BadgeGroupProps) {
	const palette = COLOR[color];
	const modern = variant === "modern";
	const leading = badgePosition === "leading";
	const interactive = rest.href !== undefined || rest.onClick !== undefined;
	const arrow = (px: number) => (interactive ? <ArrowRight size={px} /> : null);
	const dot = <span aria-hidden="true" className={cx("size-2 shrink-0 rounded-full", palette.dot)} />;

	const inner = (
		<span
			className={cx(
				"inline-flex min-w-0 items-center gap-1 bg-primary inset-ring",
				modern
					? "rounded-sm text-secondary inset-ring-primary shadow-xs"
					: cx("rounded-full", palette.badge),
				BADGE_PAD[size],
				!leading && interactive && (size === "md" ? "pr-1.5" : "pr-2"),
				modern && leading && "pl-1.5",
			)}
		>
			{modern && leading ? dot : null}
			{isText(badge) ? <span className="truncate">{badge}</span> : badge}
			{leading ? null : arrow(12)}
		</span>
	);
	const message = (
		// It gives way first, so that the badge is only cut when it does not fit alone
		<span className="inline-flex min-w-0 shrink-9999 items-center gap-1.5">
			{modern && !leading ? dot : null}
			<span className="truncate">{children}</span>
			{leading ? arrow(16) : null}
		</span>
	);

	const classes = cx(
		"inline-flex max-w-full items-center gap-2 whitespace-nowrap font-body font-medium no-underline inset-ring",
		size === "md" ? "text-xs" : "text-sm",
		modern
			? "rounded-md bg-primary text-secondary inset-ring-primary shadow-xs"
			: cx("rounded-full", palette.pill),
		PAD[badgePosition][size],
		interactive &&
			"cursor-pointer transition-colors duration-100 ease-linear focus-visible:shadow-focus-ring focus-visible:outline-none",
		interactive && (modern ? "hover:bg-secondary" : palette.hover),
		className,
	);
	// The space separates badge and message when they are read («Nuevo Hemos publicado…»); in flex it is not seen
	const content = leading ? (
		<>
			{inner} {message}
		</>
	) : (
		<>
			{message} {inner}
		</>
	);

	if (rest.href !== undefined)
		return (
			<Link {...(rest as AsLink)} className={classes}>
				{content}
			</Link>
		);
	if (rest.onClick !== undefined)
		return (
			<button type="button" {...(rest as AsButton)} className={cx(classes, "border-0")}>
				{content}
			</button>
		);
	return <div className={classes}>{content}</div>;
}
