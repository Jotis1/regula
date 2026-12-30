import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { CheckIcon, type CheckIconColor, type CheckIconVariant } from "./CheckIcon.js";

export type CheckItemSize = "sm" | "md" | "lg";

export interface CheckItemProps {
	/** El texto: lo que incluye el plan, el paso hecho. */
	children: ReactNode;
	/**
	 * How the circle of the check is painted, as in `CheckIcon`.
	 * - `default`: a circle with a tint of the colour, and the check in the colour.
	 * - `line`: only the outline of the circle, with the check. The lightest one.
	 * - `filled`: a circle of the solid colour, with a white check. The one that stands out most.
	 * @default "default"
	 */
	variant?: CheckIconVariant;
	/**
	 * Color of the check, as in `CheckIcon`.
	 * @default "brand"
	 */
	color?: CheckIconColor;
	/**
	 * `sm` check de 20 y `text-sm` - `md` 24 y `text-md` - `lg` 28 y `text-lg` (Figma `Check item text`, `1345:1610`).
	 * En un contenedor estrecho baja un paso, como el Figma en móvil.
	 * @default "md"
	 */
	size?: CheckItemSize;
	/** Elemento que pinta: `li` dentro de una lista (`<ul>`), o `div` suelto. @default "li" */
	as?: "li" | "div";
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const TEXT: Record<CheckItemSize, string> = {
	sm: "text-sm",
	md: "text-md @max-sm:text-sm",
	lg: "text-lg @max-sm:text-md",
};

/** Una línea con su check: lo que incluye un plan, una ventaja, un paso hecho. Va en una lista. */
export function CheckItem({
	children,
	variant = "default",
	color = "brand",
	size = "md",
	as = "li",
	className,
}: CheckItemProps) {
	const Tag = as;
	return (
		<Tag
			className={cx("flex list-none items-start gap-3 font-body text-tertiary", TEXT[size], className)}
		>
			<CheckIcon variant={variant} color={color} size={size} />
			<span className="min-w-0 pt-px wrap-break-word">{children}</span>
		</Tag>
	);
}
