import { XClose } from "@untitledui/icons";
import type { ButtonHTMLAttributes } from "react";
import { cx } from "../internal/cx.js";
import { PRESS } from "../internal/motion.js";
import { Named } from "../internal/said.js";
import { say } from "../internal/say.js";

export interface CloseButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
	/** Accessible name. By default, "Cerrar". */
	label?: string;
	/** Size: `sm` (36 px, by default), `md` (40) or `lg` (44, with an X of 24). */
	size?: "sm" | "md" | "lg";
	/** For dark or coloured backgrounds: a light X and a translucent white background on hover. */
	onDark?: boolean;
}

const sizes = {
	sm: { box: "size-9", icon: 20 },
	md: { box: "size-10", icon: 20 },
	lg: { box: "size-11", icon: 24 },
} as const;

/** Square button with the X, to close modals, alerts and notifications. */
export function CloseButton({ label, size = "sm", onDark = false, className, ...rest }: CloseButtonProps) {
	return (
		<Named
			as="button"
			type="button"
			aria-label={label ?? say("close")}
			{...rest}
			className={cx(
				"relative inline-flex",
				sizes[size].box,
				"shrink-0 cursor-pointer items-center justify-center rounded-lg bg-transparent p-2",
				onDark ? "text-fg-white/70" : "text-fg-quaternary",
				PRESS,
				onDark
					? "enabled:hover:bg-fg-white/20 enabled:hover:text-fg-white"
					: "enabled:hover:bg-primary_hover enabled:hover:text-fg-quaternary_hover",
				"focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
		>
			<XClose size={sizes[size].icon} />
		</Named>
	);
}
