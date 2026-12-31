import { type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import { said, say } from "../internal/say.js";

export interface FieldGroupProps {
	/** Title of the group: what its fields have in common. */
	label: ReactNode;
	/** The fields or the checkboxes. The group puts the space between them. */
	children: ReactNode;
	/** Hint of the group, between its title and its fields. */
	hint?: ReactNode;
	/** Error of the group as a whole, under its fields, or `true` to mark it without a text. */
	error?: string | boolean;
	/** Adds the asterisk after the title, and says it to a screen reader. */
	required?: boolean;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** What a screen reader says of a required group. @default "obligatorio" */
		required?: string;
	};
	/** Turns off every field of the group: none can be used or is sent. */
	disabled?: boolean;
	/**
	 * Whether the group has a box.
	 * - `plain`: without a frame.
	 * - `card`: with a border around it.
	 * @default "plain"
	 */
	variant?: "plain" | "card";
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
	labels,
	disabled,
	variant = "plain",
	className,
}: FieldGroupProps) {
	const id = useId();
	const message = typeof error === "string" ? error : "";
	const described = [hint && `${id}-hint`, message && `${id}-error`].filter(Boolean).join(" ");
	return (
		<fieldset
			disabled={disabled}
			aria-describedby={described || undefined}
			className={cx(
				"m-0 min-w-0 border-0 p-0 font-body",
				variant === "card" &&
					"rounded-xl bg-primary p-4 shadow-[inset_0_0_0_1px_var(--border-secondary)]",
				variant === "card" && error && "shadow-[inset_0_0_0_1px_var(--border-error_subtle)]",
				className,
			)}
		>
			{/* Floated, the legend takes its place inside the padding instead of on the border */}
			<legend
				className={cx(
					"float-left w-full p-0 text-sm font-semibold text-secondary",
					hint ? "mb-1" : "mb-3",
				)}
			>
				{label}
				{required ? (
					<>
						<span
							aria-hidden="true"
							className={cx("ml-0.5", error ? "text-error-primary" : "text-brand-tertiary")}
						>
							*
						</span>
						{/* A `fieldset` cannot be aria-required */}
						<span className="sr-only"> ({said(labels?.required ?? say("required"))})</span>
					</>
				) : null}
			</legend>
			{hint ? (
				<p
					id={`${id}-hint`}
					className={cx(
						"clear-both m-0 mb-3 text-sm",
						error === true ? "text-error-primary" : "text-tertiary",
					)}
				>
					{hint}
				</p>
			) : null}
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
				<p id={`${id}-error`} className="m-0 mt-3 text-sm text-error-primary">
					{message}
				</p>
			) : null}
		</fieldset>
	);
}
