import { Loading02 } from "@untitledui/icons";
import {
	type AnchorHTMLAttributes,
	type ButtonHTMLAttributes,
	forwardRef,
	type ReactNode,
	type Ref,
} from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { Link } from "../internal/link.js";
import { LoadingButton } from "../internal/loading-button.js";
import { PRESS } from "../internal/motion.js";

export type ButtonHierarchy = "primary" | "secondary" | "tertiary" | "link-color" | "link-gray";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

interface ButtonBase {
	/**
	 * Hierarchy: a single `primary` per view or modal.
	 * @default "primary"
	 */
	hierarchy?: ButtonHierarchy;
	/**
	 * Height: `xs` 32 - `sm` 36 - `md` 40 - `lg` 44 - `xl` 48.
	 * @default "md"
	 */
	size?: ButtonSize;
	/** Destructive action. With `primary`, only when deleting is the main action. */
	destructive?: boolean;
	/**
	 * Shows a spinner and, while it lasts, ignores presses without losing the focus. Always pass it as `true` or
	 * `false`.
	 */
	loading?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

interface WithText extends ButtonBase {
	/** Icon before the text: a component from `@untitledui/icons` (`Plus`) or a node. */
	iconLeading?: IconProp;
	/** Icon after the text: a component from `@untitledui/icons` (`Plus`) or a node. */
	iconTrailing?: IconProp;
	/** Not allowed with text: for an icon-only button use the `iconOnly` variant. */
	iconOnly?: undefined;
	/** Accessible name, when it differs from the visible text. */
	label?: string;
	/** The text of the button. */
	children?: ReactNode;
}

interface IconOnly extends ButtonBase {
	/**
	 * Icon-only button: a component from `@untitledui/icons` (`Rocket02`) or a node (`<Rocket02 />`). It requires
	 * `label` for screen readers.
	 */
	iconOnly: IconProp;
	/** Accessible name of the icon-only button. */
	label: string;
	/** Not allowed on an icon-only button: the icon goes in `iconOnly`. */
	iconLeading?: undefined;
	/** Not allowed on an icon-only button: the icon goes in `iconOnly`. */
	iconTrailing?: undefined;
	/** Not allowed on an icon-only button: its name goes in `label`. */
	children?: undefined;
}

type AsButton = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
	href?: undefined;
};
type AsLink = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
	/** With `href` it is painted as an `<a>` link with the same look. */
	href: string;
	disabled?: boolean;
};

export type ButtonProps = (WithText | IconOnly) & (AsButton | AsLink);

const BASE =
	"relative inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg font-body text-sm font-semibold no-underline cursor-pointer focus-visible:outline-none focus-visible:shadow-focus-ring disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

const SIZE: Record<ButtonSize, string> = {
	xs: "h-8 px-2.5 py-1.5",
	sm: "h-9 px-3 py-2",
	md: "h-10 px-3.5 py-2.5",
	lg: "h-11 px-4 py-2.5 gap-1.5 text-md",
	xl: "h-12 px-4.5 py-3 gap-1.5 text-md",
};
const ICON_ONLY: Record<ButtonSize, string> = {
	xs: "w-8 p-1.5",
	sm: "w-9 p-2",
	md: "w-10 p-2.5",
	lg: "w-11 p-3",
	xl: "w-12 p-3.5",
};

const SKEUO_BORDER = "shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)]";
const SKEUO_ERROR_BORDER =
	"shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-error_subtle)]";
// Inner border of the primary: white gradient from 12 % to 0 (Button card)
const HIGHLIGHT =
	// color-fijo: inner shine of the primary button, white 12 % → 0 in both themes (Button card)
	"before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:p-0.5 before:content-[''] before:bg-[linear-gradient(180deg,#ffffff1f,#ffffff00)] before:[mask:linear-gradient(black_0_0)_content-box_exclude,linear-gradient(black_0_0)]";

const HIERARCHY: Record<ButtonHierarchy, string> = {
	primary: `bg-brand-solid text-white shadow-xs-skeuomorphic not-disabled:not-aria-disabled:hover:bg-brand-solid_hover ${HIGHLIGHT}`,
	secondary: `bg-primary text-secondary ${SKEUO_BORDER} not-disabled:not-aria-disabled:hover:bg-primary_hover not-disabled:not-aria-disabled:hover:text-secondary_hover [&_svg]:text-fg-quaternary`,
	tertiary:
		"bg-transparent text-tertiary not-disabled:not-aria-disabled:hover:bg-primary_hover not-disabled:not-aria-disabled:hover:text-tertiary_hover [&_svg]:text-fg-quaternary",
	"link-color":
		"h-auto p-0 rounded-sm bg-transparent text-brand-secondary not-disabled:not-aria-disabled:hover:text-brand-secondary_hover not-disabled:not-aria-disabled:hover:underline underline-offset-3",
	"link-gray":
		"h-auto p-0 rounded-sm bg-transparent text-tertiary not-disabled:not-aria-disabled:hover:text-tertiary_hover not-disabled:not-aria-disabled:hover:underline underline-offset-3",
};

const DESTRUCTIVE: Record<ButtonHierarchy, string> = {
	primary: "bg-error-solid not-disabled:not-aria-disabled:hover:bg-error-solid_hover",
	secondary: `text-error-primary ${SKEUO_ERROR_BORDER} not-disabled:not-aria-disabled:hover:bg-error-primary not-disabled:not-aria-disabled:hover:text-error-primary_hover [&_svg]:text-fg-error-secondary`,
	tertiary:
		"text-error-primary not-disabled:not-aria-disabled:hover:bg-error-primary not-disabled:not-aria-disabled:hover:text-error-primary_hover [&_svg]:text-fg-error-secondary",
	"link-color": "text-error-primary not-disabled:not-aria-disabled:hover:text-error-primary_hover",
	"link-gray": "text-error-primary not-disabled:not-aria-disabled:hover:text-error-primary_hover",
};

/** The action of the screen: five hierarchies and five sizes. It takes `ref` (to the `<button>` or the `<a>`). */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(
	{
		hierarchy = "primary",
		size = "md",
		destructive,
		loading,
		iconLeading,
		iconTrailing,
		iconOnly,
		label,
		children,
		className,
		...rest
	}: ButtonProps,
	ref,
) {
	const link = hierarchy.startsWith("link");
	const iconSize = size === "xs" ? 16 : 20;
	const classes = cx(
		BASE,
		link ? "transition-colors duration-100 ease-linear" : [SIZE[size], PRESS],
		iconOnly && !link && ICON_ONLY[size],
		HIERARCHY[hierarchy],
		destructive && DESTRUCTIVE[hierarchy],
		destructive && "focus-visible:shadow-focus-ring-error",
		className,
	);
	const spinner = (
		<Loading02
			size={iconSize}
			// Paused and not removed: when it ends, it fades out at the angle it was at
			className={cx(
				"animate-spin motion-reduce:animate-none",
				loading === false && "[animation-play-state:paused]",
			)}
		/>
	);
	const wide = !link && (size === "lg" || size === "xl");
	// With the `loading` prop, the slot of the spinner always exists and measures zero until it is needed
	const slot = (
		<span
			aria-hidden="true"
			className={cx(
				"flex flex-none overflow-hidden motion-safe:transition-[width,margin,opacity] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]",
				loading ? (size === "xs" ? "w-4" : "w-5") : ["w-0 opacity-0", wide ? "-mr-1.5" : "-mr-1"],
			)}
		>
			<span className="flex-none">{spinner}</span>
		</span>
	);
	const content = iconOnly ? (
		<>
			{loading ? spinner : iconSlot(iconOnly, iconSize)}
			<span className="sr-only">{label}</span>
		</>
	) : (
		<>
			{iconLeading
				? loading
					? spinner
					: iconSlot(iconLeading, iconSize)
				: loading !== undefined
					? slot
					: null}
			<span className={link ? undefined : "px-0.5"}>{children}</span>
			{iconSlot(iconTrailing, iconSize)}
		</>
	);

	const name = iconOnly ? undefined : label;

	if ("href" in rest && rest.href !== undefined) {
		const { disabled, ...anchor } = rest as AsLink;
		const inactive = disabled || loading;
		return (
			<Link
				aria-label={name}
				{...anchor}
				ref={ref as Ref<HTMLAnchorElement>}
				className={classes}
				aria-busy={loading || undefined}
				aria-disabled={inactive || undefined}
				tabIndex={inactive ? -1 : anchor.tabIndex}
				href={inactive ? undefined : anchor.href}
			>
				{content}
			</Link>
		);
	}
	const button = {
		"aria-label": name,
		...(rest as AsButton),
		ref: ref as Ref<HTMLButtonElement>,
		className: classes,
		children: content,
	};
	return loading === undefined ? (
		<button type="button" {...button} />
	) : (
		<LoadingButton {...button} loading={loading} />
	);
});
