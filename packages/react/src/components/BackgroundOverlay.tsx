import { cx } from "../internal/cx.js";

export interface BackgroundOverlayProps {
	/**
	 * How much it darkens what is behind.
	 * - `default`: an even dark veil, at 70 %.
	 * - `gradient`: the same veil, from 35 % at the top to 70 % at the bottom. For a text at the bottom of a photo.
	 * - `transparent`: no veil, only the blur.
	 * @default "default"
	 */
	variant?: "default" | "gradient" | "transparent";
	/**
	 * Blurs what is behind (8 px).
	 * @default true
	 */
	blur?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Layer over an image or a composition (Figma `Background overlay`, `4896:411056`): an overlay that is dark, a gradient
 * or transparent, with blur. It fills its container (`absolute inset-0`), which has to be `relative`; what goes on top
 * is placed after it. It is decorative. `Modal` and `Slideout` have their own.
 */
export function BackgroundOverlay({ variant = "default", blur = true, className }: BackgroundOverlayProps) {
	return (
		<div
			aria-hidden="true"
			className={cx(
				"pointer-events-none absolute inset-0",
				blur && "backdrop-blur-[8px]",
				variant === "default" && "bg-overlay/70",
				variant === "gradient" && "bg-gradient-to-b from-overlay/35 to-overlay/70",
				className,
			)}
		/>
	);
}
