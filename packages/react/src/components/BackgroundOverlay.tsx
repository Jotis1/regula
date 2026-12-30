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
	 * Desenfoca lo que hay detrás (8 px).
	 * @default true
	 */
	blur?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Capa sobre una imagen o una composición (Figma `Background overlay`, `4896:411056`): un velo oscuro, en degradado o
 * transparente, con desenfoque. Ocupa su contenedor (`absolute inset-0`), que tiene que ser `relative`; lo que va
 * encima se pone después. Es decorativa. `Modal` y `Slideout` llevan la suya.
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
