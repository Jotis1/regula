"use client";

import type { ReactNode } from "react";
import { Switch } from "react-aria-components";
import { type ChoiceSize, ChoiceText, choiceLabel } from "../internal/choice.js";
import { cx } from "../internal/cx.js";

export interface ToggleProps {
	/** Label next to the toggle. */
	label?: ReactNode;
	/** Supporting text under the label. */
	hint?: ReactNode;
	/**
	 * Node after the text of the label, pushed to the right and outside the toggle: a click on it does not flip it.
	 * With it, `className` goes on the whole row.
	 */
	labelAside?: ReactNode;
	/** Accessible name if there is no visible `label`. With `label`, it wins over it. */
	"aria-label"?: string;
	/** Id of the element that names the toggle. */
	"aria-labelledby"?: string;
	/** Whether it is on (controlled). */
	checked?: boolean;
	/** Whether it starts on (uncontrolled). */
	defaultChecked?: boolean;
	/** Called with the new state when the user flips it. */
	onChange?: (checked: boolean) => void;
	/**
	 * Track of 36×20 (`sm`) or 44×24 (`md`).
	 * @default "sm"
	 */
	size?: ChoiceSize;
	/**
	 * How thick the track is.
	 * - `default`: a track with the handle inside.
	 * - `slim`: a thinner track, with a border and a handle as high as it.
	 * @default "default"
	 */
	variant?: "default" | "slim";
	/** Disables the control. */
	disabled?: boolean;
	/** Name of the field when the form is sent. */
	name?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Pulsado, el tirador se estira hacia el centro. Ancho, margen y sitio van con la misma duración y con `data-pressed` (en
// un móvil, `:active` dura más que el toque): así llega ya con su tamaño.
const HANDLE: Record<ChoiceSize, string> = {
	sm: "size-4 group-data-selected:translate-x-4 motion-safe:group-data-pressed:w-5 motion-safe:group-data-selected:group-data-pressed:-ml-1 motion-safe:transition-[translate,width,margin] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]",
	md: "size-5 group-data-selected:translate-x-5 motion-safe:group-data-pressed:w-6 motion-safe:group-data-selected:group-data-pressed:-ml-1 motion-safe:transition-[translate,width,margin] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]",
};

// Variante fina del Figma (`_Toggle base`, Type=Slim): pista sin relleno con borde `border-secondary` mientras está
// apagada, y tirador a su misma altura con borde `toggle-border` (encendido, `toggle-slim-border_pressed`).
const SLIM_TRACK =
	"relative flex-none rounded-full bg-tertiary shadow-[inset_0_0_0_1px_var(--border-secondary)] transition-colors duration-150 group-data-selected:bg-brand-solid group-data-selected:shadow-none group-data-selected:group-data-hovered:bg-brand-solid_hover group-data-focus-visible:shadow-[inset_0_0_0_1px_var(--border-secondary),var(--focus-ring-shadow)] group-data-selected:group-data-focus-visible:shadow-focus-ring group-data-disabled:opacity-50";
const SLIM_HANDLE =
	"block rounded-full bg-fg-white shadow-[var(--shadow-sm),inset_0_0_0_1px_var(--toggle-border)] group-data-selected:shadow-[var(--shadow-sm),inset_0_0_0_1px_var(--toggle-slim-border_pressed)]";

/** Interruptor (`role="switch"`) para ajustes que se aplican al momento, sin botón de guardar. */
export function Toggle({
	label,
	hint,
	labelAside,
	checked,
	defaultChecked,
	onChange,
	size = "sm",
	variant = "default",
	disabled,
	name,
	className,
	"aria-label": ariaLabel,
	"aria-labelledby": ariaLabelledby,
}: ToggleProps) {
	const md = size === "md";
	const slim = variant === "slim";
	const aside = labelAside != null && labelAside !== false;
	const toggle = (
		<Switch
			isSelected={checked}
			defaultSelected={defaultChecked}
			onChange={onChange}
			isDisabled={disabled}
			name={name}
			aria-label={ariaLabel}
			aria-labelledby={ariaLabelledby}
			className={cx(choiceLabel(size), !aside && className)}
		>
			<span
				aria-hidden="true"
				className={
					slim
						? cx(SLIM_TRACK, md ? "h-5 w-10" : "h-4 w-8")
						: cx(
								"relative flex-none rounded-full bg-tertiary p-0.5 transition-colors duration-150 group-data-selected:bg-brand-solid group-data-selected:group-data-hovered:bg-brand-solid_hover group-data-focus-visible:shadow-focus-ring group-data-disabled:opacity-50",
								md ? "h-6 w-11" : "h-5 w-9",
							)
				}
			>
				<span
					className={cx(
						slim ? SLIM_HANDLE : "block rounded-full bg-fg-white shadow-sm",
						HANDLE[size],
					)}
				/>
			</span>
			<ChoiceText label={label} hint={hint} size={size} className="group-data-disabled:opacity-50" />
		</Switch>
	);
	if (!aside) return toggle;
	// El nodo va fuera del `<label>` del interruptor: sus botones no lo activan al pulsarlos
	return (
		<div className={cx("flex items-start", md ? "gap-3" : "gap-2", className)}>
			{toggle}
			<div className="ml-auto flex flex-none items-center gap-2">{labelAside}</div>
		</div>
	);
}
