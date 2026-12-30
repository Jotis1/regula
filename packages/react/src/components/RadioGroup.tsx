"use client";

import { type ComponentProps, type ReactNode, useEffect, useId, useRef } from "react";
import { Radio as AriaRadio, RadioGroup as AriaRadioGroup } from "react-aria-components";
import {
	CHECK_ARIA,
	type ChoiceSize,
	ChoiceText,
	choiceBox,
	choiceLabel,
	DOT_ARIA,
	radioDot,
} from "../internal/choice.js";
import { cx } from "../internal/cx.js";
import { describedBy, FieldLabel, FieldMessage, type FieldProps } from "../internal/field.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { useFieldError } from "../internal/use-field-error.js";
import { Avatar, type AvatarProps } from "./Avatar.js";

/** An option of the group. */
export interface RadioGroupOption {
	/** Identifies the option in `value`. */
	value: string;
	/** The text of the option. */
	label: ReactNode;
	/** Supporting text under the label. */
	hint?: ReactNode;
	/** Only in cards: supporting text on the same line after the label, in `text-tertiary` (e.g. "10 €/month"). */
	supporting?: ReactNode;
	/** Only in cards: what goes before the text, 32px in size: a `FeaturedIcon`, an `Avatar` or a payment logo. */
	media?: ReactNode;
	/** The option is dimmed and cannot be chosen. */
	disabled?: boolean;
	/** Only in cards: icon in a 32px box (40 in `md`) with a border and a shadow (`Icon simple` in the Figma). */
	icon?: IconProp;
	/** Only in cards: round avatar of 32px (40 in `md`) before the text. */
	avatar?: Pick<AvatarProps, "src" | "alt" | "initials">;
	/**
	 * Only in cards: payment logo in a box of 46×32px (58×40 in `md`), such as a node from `@jotis-me/assets/payments`.
	 * The package does not import them.
	 */
	paymentIcon?: ReactNode;
}

export interface RadioGroupProps extends FieldProps {
	/** Up to five options; with more, `Select`. */
	options: RadioGroupOption[];
	/** Selected option (controlled). With one that is not in `options`, such as `""`, none is chosen. */
	value?: string;
	/** Option selected at the start (uncontrolled). */
	defaultValue?: string;
	/** Called with the value of the option that was chosen. */
	onChange?: (value: string) => void;
	/**
	 * Circles of 16px (`sm`) or 20px (`md`).
	 * @default "sm"
	 */
	size?: ChoiceSize;
	/** Name of the field when the form is sent. */
	name?: string;
	/** Turns the whole group off: nothing can be chosen, and it is not sent. */
	disabled?: boolean;
	/**
	 * How each option is seen.
	 * - `default`: the usual circle with its text.
	 * - `card`: each option in a box, with a border of the brand colour on the chosen one. For few options.
	 * @default "default"
	 */
	variant?: "default" | "card";
	/**
	 * Only in cards: circle (`radio`) or box with a check (`checkbox`), at the top right.
	 * @default "radio"
	 */
	indicator?: "radio" | "checkbox";
	/** What is being chosen, if there is no visible label. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Group of mutually exclusive options with arrow keys to move between them. */
export function RadioGroup({
	options,
	value,
	defaultValue,
	onChange,
	size = "sm",
	name,
	variant = "default",
	indicator = "radio",
	disabled,
	label,
	labelAside,
	required,
	hint,
	error: givenError,
	"aria-label": ariaLabel,
	className,
}: RadioGroupProps) {
	const id = useId();
	const { error, clearError, onInvalidCapture } = useFieldError(givenError, value);
	// Without a name, the one that React Aria gives to its radios must not be sent
	const root = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const radio = name ? null : root.current?.querySelector("input");
		const form = radio?.form;
		const drop = (e: FormDataEvent) => e.formData.delete(radio?.name ?? "");
		form?.addEventListener("formdata", drop);
		return () => form?.removeEventListener("formdata", drop);
	}, [name]);
	// React Aria takes the tab stop from the chosen option: with a value of no option, the group would have none
	const known = (v?: string) => (v === undefined || options.some((o) => o.value === v) ? v : null);
	const group = {
		ref: root,
		value: known(value),
		defaultValue: known(defaultValue),
		onChange: (next: string) => {
			clearError();
			onChange?.(next);
		},
		name,
		isDisabled: disabled,
		isRequired: required,
		"aria-label": label ? undefined : ariaLabel,
		"aria-labelledby": label ? `${id}-label` : undefined,
		render: (props: ComponentProps<"div">) => (
			<div {...props} {...describedBy(id, { hint, error })} onInvalidCapture={onInvalidCapture} />
		),
	};
	// The label and the message go inside the group, so that an error that comes and goes does not mount it again
	const head = (
		<FieldLabel group id={id} label={label} required={required} error={error} labelAside={labelAside} />
	);
	const foot = <FieldMessage id={id} hint={hint} error={error} />;
	const errorBorder = error && "shadow-[inset_0_0_0_1px_var(--border-error_subtle)]";
	if (variant !== "default") {
		const md = size === "md";
		return (
			<AriaRadioGroup {...group} className={cx("flex flex-col gap-3 font-body", className)}>
				{head}
				{options.map((o) => (
					<AriaRadio
						key={o.value}
						value={o.value}
						isDisabled={o.disabled}
						className={cx(
							"group flex cursor-pointer items-start gap-1 rounded-xl bg-primary p-4 shadow-[inset_0_0_0_1px_var(--border-secondary)] transition-shadow duration-100 data-selected:shadow-[inset_0_0_0_2px_var(--border-brand)] data-disabled:cursor-not-allowed data-disabled:opacity-50",
							errorBorder,
						)}
					>
						<span className="flex min-w-0 flex-1 items-start gap-3">
							{o.media != null ? <span className="flex flex-none">{o.media}</span> : null}
							{o.media == null && o.paymentIcon != null ? (
								<span
									aria-hidden="true"
									className={cx(
										"flex flex-none items-center justify-center overflow-hidden rounded-xs bg-fg-white shadow-[inset_0_0_0_1px_var(--border-secondary)] [&>*]:h-full [&>*]:w-full",
										md ? "h-10 w-[58px]" : "h-8 w-[46px]",
									)}
								>
									{o.paymentIcon}
								</span>
							) : null}
							{o.media == null && o.paymentIcon == null && o.avatar ? (
								<span aria-hidden="true" className="flex flex-none">
									<Avatar size={md ? "md" : "sm"} {...o.avatar} />
								</span>
							) : null}
							{o.media == null && o.paymentIcon == null && !o.avatar && o.icon ? (
								<span
									aria-hidden="true"
									className={cx(
										"flex flex-none items-center justify-center rounded-md bg-primary text-fg-secondary shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)]",
										md ? "size-10" : "size-8",
									)}
								>
									{iconSlot(o.icon, md ? 20 : 16)}
								</span>
							) : null}
							<span className={cx("flex min-w-0 flex-col", md ? "text-md" : "text-sm")}>
								<span className="flex flex-wrap gap-x-1">
									<span className="font-medium text-secondary">{o.label}</span>
									{o.supporting != null ? (
										<span className="font-normal text-tertiary">{o.supporting}</span>
									) : null}
								</span>
								{o.hint != null ? (
									<span className="font-normal text-tertiary">{o.hint}</span>
								) : null}
							</span>
						</span>
						<span
							aria-hidden="true"
							className={cx(
								choiceBox(size, indicator === "radio"),
								"group-data-selected:bg-brand-solid group-data-selected:shadow-none group-data-focus-visible:shadow-focus-ring",
							)}
						>
							{indicator === "radio" ? (
								<span className={cx(radioDot(size), DOT_ARIA)} />
							) : (
								<span className={CHECK_ARIA}>
									{/* The check of the `check` icon, inline: importing Icon would bring the whole set into RadioGroup. */}
									<svg
										width={md ? 14 : 12}
										height={md ? 14 : 12}
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth={1.67}
										strokeLinecap="round"
										strokeLinejoin="round"
										aria-hidden="true"
										focusable="false"
									>
										<path d="M20 6L9 17L4 12" />
									</svg>
								</span>
							)}
						</span>
					</AriaRadio>
				))}
				{foot}
			</AriaRadioGroup>
		);
	}
	return (
		<AriaRadioGroup
			{...group}
			className={cx("flex flex-col gap-3", (label || hint || error) && "font-body", className)}
		>
			{head}
			{options.map((o) => (
				<AriaRadio
					key={o.value}
					value={o.value}
					isDisabled={o.disabled}
					className={choiceLabel(size)}
				>
					<span
						aria-hidden="true"
						className={cx(
							choiceBox(size, true),
							errorBorder,
							"group-data-selected:bg-brand-solid group-data-selected:shadow-none group-data-focus-visible:shadow-focus-ring group-data-disabled:opacity-50",
						)}
					>
						<span className={cx(radioDot(size), DOT_ARIA)} />
					</span>
					<ChoiceText
						label={o.label}
						hint={o.hint}
						size={size}
						className="group-data-disabled:opacity-50"
					/>
				</AriaRadio>
			))}
			{foot}
		</AriaRadioGroup>
	);
}
