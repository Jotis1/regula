import type { HTMLAttributes } from "react";
import { cx } from "../internal/cx.js";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
	/**
	 * La etiqueta que se pinta.
	 * @default "div"
	 */
	as?: "div" | "main" | "section" | "header" | "footer" | "article";
}

/**
 * La caja de la página: centrada, hasta 1280px (`container-max-width-desktop`), con 16px de padding a los lados
 * (`container-padding-mobile`) y 32px desde `lg` (`container-padding-desktop`).
 */
export function Container({ as: Tag = "div", className, ...props }: ContainerProps) {
	return (
		<Tag
			className={cx(
				"mx-auto w-full max-w-(--container-max-width-desktop) px-(--container-padding-mobile) lg:px-(--container-padding-desktop)",
				className,
			)}
			{...props}
		/>
	);
}
