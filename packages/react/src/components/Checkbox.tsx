"use client";

import { Check, Minus } from "@untitledui/icons";
import {
	type InputHTMLAttributes,
	type ReactNode,
	type Ref,
	useEffect,
	useId,
	useImperativeHandle,
	useRef,
} from "react";
import {
	CHECK_NATIVE,
	type ChoiceSize,
	ChoiceText,
	choiceBox,
	choiceLabel,
	hiddenInput,
} from "../internal/choice.js";
import { cx } from "../internal/cx.js";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
	/** Etiqueta junto a la casilla. */
	label?: ReactNode;
	/** Texto de apoyo bajo la etiqueta. */
	hint?: ReactNode;
	/** Selección parcial: guion en lugar de check y `aria-checked="mixed"`. */
	indeterminate?: boolean;
	/**
	 * Caja de 16px (`sm`) o 20px (`md`).
	 * @default "sm"
	 */
	size?: ChoiceSize;
	/** The element that takes the focus, to call `focus()` on it. */
	ref?: Ref<HTMLInputElement>;
}

/** Casilla para activar opciones independientes, con etiqueta y texto de apoyo. */
export function Checkbox({
	label,
	hint,
	indeterminate,
	size = "sm",
	id: givenId,
	className,
	ref: givenRef,
	...rest
}: CheckboxProps) {
	const autoId = useId();
	const id = givenId ?? autoId;
	const ref = useRef<HTMLInputElement>(null);
	useImperativeHandle(givenRef, () => ref.current as HTMLInputElement, []);
	// La propiedad `indeterminate` no existe en HTML: se pone al montar, y `aria-checked="mixed"` con ella, para
	// que el HTML de servidor no anuncie "mixed" en una casilla nativa que todavía no lo está
	useEffect(() => {
		const input = ref.current;
		if (!input) return;
		input.indeterminate = !!indeterminate;
		if (indeterminate) input.setAttribute("aria-checked", "mixed");
		else input.removeAttribute("aria-checked");
	}, [indeterminate]);
	const markSize = size === "md" ? 14 : 12;
	return (
		<label htmlFor={id} className={cx(choiceLabel(size), className)}>
			<input ref={ref} id={id} type="checkbox" {...rest} className={hiddenInput} />
			<span
				aria-hidden="true"
				className={cx(
					choiceBox(size, false),
					"peer-checked:bg-brand-solid peer-checked:shadow-none peer-focus-visible:shadow-focus-ring peer-disabled:opacity-50",
					indeterminate && "bg-brand-solid shadow-none",
				)}
			>
				{/* Las dos marcas, siempre en su sitio: una caja vacía tiene otra línea base y el texto saltaría al marcar */}
				<span className="inline-grid *:[grid-area:1/1]">
					<Minus
						size={markSize}
						strokeWidth={1.67}
						className={cx("transition-opacity duration-150", !indeterminate && "opacity-0")}
					/>
					<span className={cx(CHECK_NATIVE, indeterminate && "group-has-[:checked]:opacity-0")}>
						<Check size={markSize} strokeWidth={1.67} />
					</span>
				</span>
			</span>
			<ChoiceText label={label} hint={hint} size={size} className="peer-disabled:opacity-50" />
		</label>
	);
}
