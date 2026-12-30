import type { HTMLAttributes } from "react";
import { cx } from "../internal/cx.js";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
	/**
	 * The tag that is rendered.
	 * @default "div"
	 */
	as?: "div" | "main" | "section" | "header" | "footer" | "article";
}

/**
 * The box of the page: centred, up to 1280px (`container-max-width-desktop`), with 16px of padding on the sides
 * (`container-padding-mobile`) and 32px from `lg` (`container-padding-desktop`).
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
