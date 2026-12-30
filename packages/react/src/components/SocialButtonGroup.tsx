import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import type { SocialButtonSize } from "./SocialButton.js";

export interface SocialButtonGroupProps {
	/** The `SocialButton`s: with text in a column, with `iconOnly` in a row. */
	children: ReactNode;
	/**
	 * `column` full-width buttons, one below another - `row` buttons with only the logo, all the same width.
	 * @default "column"
	 */
	layout?: "column" | "row";
	/**
	 * The one of the buttons: it leaves 10 px (`md`) or 12 px (`lg`) between them in a column, as in the Figma.
	 * @default "md"
	 */
	size?: SocialButtonSize;
	/** Name of the group for screen readers ("Sign in with"). */
	label?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Grupo de botones de redes (Figma `Social button group`, `1256:132638`): en columna, a todo el ancho, o en fila,
 * solo con los logos y repartidos a partes iguales.
 */
export function SocialButtonGroup({
	children,
	layout = "column",
	size = "md",
	label,
	className,
}: SocialButtonGroupProps) {
	return (
		// biome-ignore lint/a11y/useSemanticElements: un grupo de botones, no de campos: <fieldset> pediría <legend> y sus estilos
		<div
			role="group"
			aria-label={label}
			className={cx(
				"flex w-full",
				layout === "column"
					? ["flex-col [&>*]:w-full", size === "md" ? "gap-2.5" : "gap-3"]
					: "flex-row gap-3 [&>*]:flex-1",
				className,
			)}
		>
			{children}
		</div>
	);
}
