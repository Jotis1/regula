import type { ReactNode } from "react";
import { cx } from "./cx.js";

export type ChoiceSize = "sm" | "md";

// Piezas comunes de Checkbox, Radio, RadioGroup y Toggle: etiqueta envolvente, caja y textos.
export const choiceLabel = (size: ChoiceSize) =>
	cx(
		"group relative inline-flex cursor-pointer items-start font-body has-[:disabled]:cursor-not-allowed data-disabled:cursor-not-allowed",
		size === "md" ? "gap-3" : "gap-2",
	);

/** El input real, invisible pero enfocable; la caja de al lado se pinta con `peer-*`. */
export const hiddenInput = "peer absolute size-px opacity-0";

/** Caja de 16 o 20px que baja 2px para alinearse con la primera línea. */
export const choiceBox = (size: ChoiceSize, radio: boolean) =>
	cx(
		// The box stays square: it does not follow the scale, where 6px does not exist
		"mt-0.5 inline-flex flex-none items-center justify-center bg-primary text-fg-white transition-[background-color] duration-150 shadow-[inset_0_0_0_1px_var(--border-primary)]",
		size === "md" ? "size-5 rounded-[6px]" : "size-4 rounded-sm",
		radio && "rounded-full",
	);

// La marca se dibuja al elegir y se funde entera al quitarla: borrada trazo a trazo, la punta redonda dejaría un punto. El
// trazo del check mide 22,6. `_NATIVE` mira al `:checked` del input y `_ARIA`, al `data-selected` de React Aria.
const MARK =
	"inline-flex opacity-0 [stroke-dasharray:23] [stroke-dashoffset:23] motion-safe:[transition:opacity_160ms,stroke-dashoffset_0s_160ms]";
export const CHECK_NATIVE = `${MARK} group-has-[:checked]:opacity-100 group-has-[:checked]:[stroke-dashoffset:0] motion-safe:group-has-[:checked]:[transition:opacity_60ms,stroke-dashoffset_200ms_cubic-bezier(.2,.7,.2,1)]`;
export const CHECK_ARIA = `${MARK} group-data-selected:opacity-100 group-data-selected:[stroke-dashoffset:0] motion-safe:group-data-selected:[transition:opacity_60ms,stroke-dashoffset_200ms_cubic-bezier(.2,.7,.2,1)]`;
const DOT =
	"scale-0 opacity-0 motion-safe:transition-[scale,opacity] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";
export const DOT_NATIVE = `${DOT} group-has-[:checked]:scale-100 group-has-[:checked]:opacity-100`;
export const DOT_ARIA = `${DOT} group-data-selected:scale-100 group-data-selected:opacity-100`;

/** Punto blanco del radio marcado: 6px, 8px en `md`. */
export const radioDot = (size: ChoiceSize) =>
	cx("rounded-full bg-fg-white", size === "md" ? "size-2" : "size-1.5");

interface ChoiceTextProps {
	label?: ReactNode;
	hint?: ReactNode;
	size: ChoiceSize;
	className?: string;
}

/** Etiqueta (`text-secondary` medium) y apoyo (`text-tertiary`); 16px en `md`. */
export function ChoiceText({ label, hint, size, className }: ChoiceTextProps) {
	if (!label && !hint) return null;
	const text = size === "md" ? "text-md" : "text-sm";
	return (
		<span className={cx("flex flex-col", size === "md" && "gap-0.5", className)}>
			{label ? <span className={cx(text, "font-medium text-secondary")}>{label}</span> : null}
			{hint ? <span className={cx(text, "font-normal text-tertiary")}>{hint}</span> : null}
		</span>
	);
}
