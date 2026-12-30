import type { ReactNode } from "react";
import { cx } from "../internal/cx.js";

export interface ContentDividerProps {
	/** Texto en el centro, como "o continúa con" o una fecha. */
	label?: ReactNode;
	/** El texto como título (`text-md` semibold en `text-primary`) en lugar de `text-sm` en `text-tertiary`. */
	heading?: boolean;
	/**
	 * What separates.
	 * - `single`: a thin line. The usual one.
	 * - `dual`: two thin lines, close together.
	 * - `fill`: a grey band, with the text inside.
	 * @default "single"
	 */
	variant?: "single" | "dual" | "fill";
	/**
	 * Lo del centro como en el Figma: un `Button` («Cargar más»), un `Button` solo icono o un `ButtonGroup` (anterior,
	 * añadir y siguiente, o «Ver todo / Activos / Inactivos»). Sustituye a `label`.
	 */
	children?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const LINE: Record<NonNullable<ContentDividerProps["variant"]>, string> = {
	single: "border-t border-secondary",
	dual: "h-[5px] border-y border-secondary",
	fill: "h-8 bg-secondary",
};

/** Separador horizontal, solo o con texto o un botón en el centro. */
export function ContentDivider({
	label,
	heading,
	variant = "single",
	children,
	className,
}: ContentDividerProps) {
	const mid = children ? (
		children
	) : label ? (
		<span
			className={cx(
				"min-w-0 text-center wrap-anywhere",
				heading ? "text-md font-semibold text-primary" : "text-sm font-medium text-tertiary",
				variant === "fill" && "flex min-h-8 items-center bg-secondary px-2 py-1",
			)}
		>
			{label}
		</span>
	) : null;
	const line = (
		<span
			aria-hidden="true"
			className={cx(
				"flex-1",
				LINE[variant],
				!children && label && "min-w-6",
				// The band is as high as a text of several lines
				!children && label && variant === "fill" && "h-auto min-h-8 self-stretch",
			)}
		/>
	);
	return (
		<div
			role={mid ? undefined : "separator"}
			className={cx("flex items-center font-body", variant === "fill" ? "gap-0" : "gap-2", className)}
		>
			{line}
			{mid}
			{mid ? line : null}
		</div>
	);
}
