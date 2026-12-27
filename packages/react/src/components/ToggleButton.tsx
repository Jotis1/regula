"use client";

import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { PRESS } from "../internal/motion.js";
import { useControllable } from "../internal/use-controllable.js";

const FILL = {
	red: "aria-pressed:[&_svg]:text-fg-error-primary",
	amber: "aria-pressed:[&_svg]:text-fg-warning-primary",
	brand: "aria-pressed:[&_svg]:text-fg-brand-primary",
};

interface ToggleButtonBase
	extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange" | "aria-pressed" | "type"> {
	/** Whether the button is on (controlled). */
	selected?: boolean;
	/** Whether the button starts on (uncontrolled). */
	defaultSelected?: boolean;
	/** Called with the new state when the button is pressed. */
	onChange?: (selected: boolean) => void;
	/**
	 * Fills the icon with this colour when it is on, in place of the grey background: `red` for a like, `amber` for a
	 * favourite, `brand` for something saved. For icons with a closed shape: a heart, a star, a bookmark.
	 */
	fill?: "red" | "amber" | "brand";
	/**
	 * `secondary` with border and shadow - `tertiary` without background until it is hovered or on, for toolbars.
	 * By default `secondary`, or `tertiary` for an icon alone with `fill`.
	 */
	hierarchy?: "secondary" | "tertiary";
	/**
	 * Height: `sm` 36 - `md` 40.
	 * @default "md"
	 */
	size?: "sm" | "md";
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Ref to the `<button>`. */
	ref?: Ref<HTMLButtonElement>;
}

interface WithText extends ToggleButtonBase {
	/** Icon before the text. */
	iconLeading?: IconProp;
	/** Not allowed with text: for an icon-only button use the `iconOnly` variant. */
	iconOnly?: undefined;
	/** Accessible name, when it differs from the visible text. */
	label?: string;
	/** The text of the button. It does not change when it is on. */
	children?: ReactNode;
}

interface IconOnly extends ToggleButtonBase {
	/** Icon-only button. It needs `label`. */
	iconOnly: IconProp;
	/** Accessible name of the icon-only button. It does not change when it is on. */
	label: string;
	/** Not allowed on an icon-only button: the icon goes in `iconOnly`. */
	iconLeading?: undefined;
	/** Not allowed on an icon-only button: its name goes in `label`. */
	children?: undefined;
}

export type ToggleButtonProps = WithText | IconOnly;

/** Button that stays on when it is pressed, like bold in an editor. It tells its state with `aria-pressed`. */
export function ToggleButton({
	selected,
	defaultSelected = false,
	onChange,
	onClick,
	fill,
	iconOnly,
	hierarchy = fill && iconOnly !== undefined ? "tertiary" : "secondary",
	size = "md",
	iconLeading,
	label,
	children,
	className,
	...rest
}: ToggleButtonProps) {
	const [on, setOn] = useControllable(selected, defaultSelected, onChange);
	const only = iconOnly !== undefined;
	return (
		<button
			{...rest}
			type="button"
			aria-label={label}
			aria-pressed={on}
			onClick={(e) => {
				onClick?.(e);
				if (e.defaultPrevented) return;
				setOn(!on);
				// Only when someone turns it on: a list that loads with twenty likes stays still
				if (fill && !on && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
					e.currentTarget
						.querySelector("svg")
						?.animate?.(
							{ scale: [1, 1.25, 1] },
							{ duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" },
						);
			}}
			className={cx(
				"relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border-0 font-body text-sm font-semibold text-secondary focus-visible:shadow-focus-ring focus-visible:outline-none enabled:hover:bg-primary_hover enabled:hover:text-secondary_hover disabled:cursor-not-allowed disabled:opacity-50 aria-pressed:text-secondary_hover [&_svg]:text-fg-quaternary",
				fill
					? cx("aria-pressed:[&_svg]:fill-current", FILL[fill])
					: "aria-pressed:bg-secondary_hover enabled:hover:aria-pressed:bg-secondary_hover aria-pressed:[&_svg]:text-fg-quaternary_hover",
				PRESS,
				hierarchy === "secondary"
					? "bg-primary shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)]"
					: "bg-transparent",
				size === "md" ? "h-10" : "h-9",
				only ? (size === "md" ? "w-10" : "w-9") : size === "md" ? "px-4" : "px-3.5",
				className,
			)}
		>
			{iconSlot(only ? iconOnly : iconLeading, 20)}
			{children}
		</button>
	);
}
