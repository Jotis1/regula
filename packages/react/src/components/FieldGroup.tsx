import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";

export interface FieldGroupProps {
	/** Title of the group: what its fields have in common. */
	label: ReactNode;
	/** The fields or the checkboxes. The group puts the space between them. */
	children: ReactNode;
	/** Hint of the group. An `error` with text takes its place. */
	hint?: ReactNode;
	/** Error of the group as a whole, or `true` to mark it without a text. */
	error?: string | boolean;
	/** Adds the asterisk after the title. */
	required?: boolean;
	/** Turns off every field of the group: none can be used or is sent. */
	disabled?: boolean;
	/**
	 * `plain` without a frame - `card` with a border around it.
	 * @default "plain"
	 */
	appearance?: "plain" | "card";
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Several fields or checkboxes under one title, with the hint and the error of the group. */
export function FieldGroup({
	label,
	children,
	hint,
	error,
	required,
	disabled,
	appearance = "plain",
	className,
}: FieldGroupProps) {
	const id = useId();
	const message = typeof error === "string" && error ? error : hint;
	return (
		<fieldset
			disabled={disabled}
			aria-describedby={message ? id : undefined}
			className={cx(
				"m-0 min-w-0 border-0 p-0 font-body",
				appearance === "card" &&
					"rounded-xl bg-primary p-4 shadow-[inset_0_0_0_1px_var(--border-secondary)]",
				appearance === "card" && error && "shadow-[inset_0_0_0_1px_var(--border-error_subtle)]",
				className,
			)}
		>
			{/* Floated, the legend takes its place inside the padding instead of on the border */}
			<legend className="float-left mb-3 w-full p-0 text-sm font-semibold text-secondary">
				{label}
				{required ? (
					<span
						aria-hidden="true"
						className={cx("ml-0.5", error ? "text-error-primary" : "text-brand-tertiary")}
					>
						*
					</span>
				) : null}
			</legend>
			<div
				className={cx(
					"clear-both flex min-w-0 flex-col gap-3",
					// The whole group fades at once: a checkbox that also fades by itself would fade twice
					disabled && "pointer-events-none opacity-50 [&_input:disabled~*]:opacity-100!",
				)}
			>
				{children}
			</div>
			{message ? (
				<p id={id} className={cx("m-0 mt-3 text-sm", error ? "text-error-primary" : "text-tertiary")}>
					{message}
				</p>
			) : null}
		</fieldset>
	);
}
