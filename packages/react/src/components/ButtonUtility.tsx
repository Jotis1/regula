"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactElement } from "react";
import type { BubbleSide } from "../internal/bubble.js";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { Link } from "../internal/link.js";
import { PRESS } from "../internal/motion.js";
import { Tooltip } from "./Tooltip.js";

export type ButtonUtilityHierarchy = "secondary" | "tertiary";
export type ButtonUtilitySize = "xs" | "sm";

interface Base {
	/** Icon of the button: 16px in `xs`, 20px in `sm`. */
	icon: NonNullable<IconProp>;
	/** Accessible name and text of the tooltip. Required: the button has no visible text. */
	label: string;
	/**
	 * `secondary` with a border and a shadow - `tertiary` without a background until the pointer is over it.
	 * @default "secondary"
	 */
	hierarchy?: ButtonUtilityHierarchy;
	/**
	 * `xs` icon of 16 - `sm` icon of 20, both with 6px of padding.
	 * @default "sm"
	 */
	size?: ButtonUtilitySize;
	/**
	 * Shows `label` in a tooltip on hover or on focus. `false` removes it.
	 * @default true
	 */
	tooltip?: boolean;
	/**
	 * Side of the button where the tooltip appears.
	 * @default "top"
	 */
	tooltipPlacement?: BubbleSide;
	/** Forces the tooltip to be visible (previews and screenshots). */
	tooltipOpen?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

type AsButton = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
	href?: undefined;
};
type AsLink = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
	/** With `href` it is painted as an `<a>` link with the same look. */
	href: string;
	disabled?: boolean;
};

export type ButtonUtilityProps = Base & (AsButton | AsLink);

const BASE =
	"relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm p-1.5 text-fg-quaternary no-underline focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 not-disabled:not-aria-disabled:hover:bg-primary_hover not-disabled:not-aria-disabled:hover:text-fg-quaternary_hover";

const HIERARCHY: Record<ButtonUtilityHierarchy, string> = {
	// Borde de 1px como sombra interior, como `Button` secundario: no suma al tamaño
	secondary: "bg-primary shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)]",
	tertiary: "bg-transparent",
};

/**
 * Botón pequeño de solo icono para barras de herramientas (copiar, editar, borrar una fila). Dice qué hace en un
 * tooltip al pasar el ratón o al enfocarlo.
 */
export function ButtonUtility({
	icon,
	label,
	hierarchy = "secondary",
	size = "sm",
	tooltip = true,
	tooltipPlacement,
	tooltipOpen,
	className,
	...rest
}: ButtonUtilityProps) {
	const classes = cx(BASE, PRESS, HIERARCHY[hierarchy], className);
	const glyph = iconSlot(icon, size === "xs" ? 16 : 20);
	let control: ReactElement;
	let inactive: boolean;
	if ("href" in rest && rest.href !== undefined) {
		const { disabled, ...anchor } = rest as AsLink;
		inactive = !!disabled;
		control = (
			<Link
				{...anchor}
				aria-label={label}
				aria-disabled={inactive || undefined}
				tabIndex={inactive ? -1 : anchor.tabIndex}
				href={inactive ? undefined : anchor.href}
				className={classes}
			>
				{glyph}
			</Link>
		);
	} else {
		const button = rest as AsButton;
		inactive = !!button.disabled;
		control = (
			<button type="button" {...button} aria-label={label} className={classes}>
				{glyph}
			</button>
		);
	}
	// Deshabilitado no dice nada: sin tooltip, como un botón que no responde
	if (!tooltip || inactive) return control;
	return (
		<Tooltip title={label} placement={tooltipPlacement} open={tooltipOpen}>
			{control}
		</Tooltip>
	);
}
