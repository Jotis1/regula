import { type InputHTMLAttributes, type ReactNode, type Ref, useId } from "react";
import {
	type ChoiceSize,
	ChoiceText,
	choiceBox,
	choiceLabel,
	DOT_NATIVE,
	hiddenInput,
	radioDot,
} from "../internal/choice.js";
import { cx } from "../internal/cx.js";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
	/** Label next to the button. */
	label?: ReactNode;
	/** Supporting text under the label. */
	hint?: ReactNode;
	/**
	 * Circle of 16px (`sm`) or 20px (`md`).
	 * @default "sm"
	 */
	size?: ChoiceSize;
	/** The element that takes the focus, to call `focus()` on it. */
	ref?: Ref<HTMLInputElement>;
}

/** Single option button, with a native `<input type="radio">`. In a group, use `RadioGroup`. */
export function Radio({ label, hint, size = "sm", id: givenId, className, ...rest }: RadioProps) {
	const autoId = useId();
	const id = givenId ?? autoId;
	return (
		<label htmlFor={id} className={cx(choiceLabel(size), className)}>
			<input id={id} type="radio" {...rest} className={hiddenInput} />
			<span
				aria-hidden="true"
				className={cx(
					choiceBox(size, true),
					"peer-checked:bg-brand-solid peer-checked:shadow-none peer-focus-visible:shadow-focus-ring peer-disabled:opacity-50",
				)}
			>
				{/* Always in the flow: an empty box has another baseline and the line would jump when checking it */}
				<span className={cx(radioDot(size), DOT_NATIVE)} />
			</span>
			<ChoiceText label={label} hint={hint} size={size} className="peer-disabled:opacity-50" />
		</label>
	);
}
