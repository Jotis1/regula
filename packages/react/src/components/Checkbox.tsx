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
	/** Label next to the checkbox. */
	label?: ReactNode;
	/** Supporting text under the label. */
	hint?: ReactNode;
	/** Partial selection: a dash instead of the check, and `aria-checked="mixed"`. */
	indeterminate?: boolean;
	/**
	 * Box of 16px (`sm`) or 20px (`md`).
	 * @default "sm"
	 */
	size?: ChoiceSize;
	/** The element that takes the focus, to call `focus()` on it. */
	ref?: Ref<HTMLInputElement>;
}

/** Checkbox to turn on independent options, with a label and supporting text. */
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
	// The `indeterminate` property does not exist in HTML: it is set on mount, and `aria-checked="mixed"` with it, so that
	// the server HTML does not announce "mixed" on a native checkbox that is not in that state yet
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
				{/* Both marks, always in place: an empty box has another baseline and the text would jump when it is checked */}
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
