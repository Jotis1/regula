"use client";

import { AlertCircle, Loading02 } from "@untitledui/icons";
import { type Ref, useId, useImperativeHandle, useRef, useState } from "react";
import { ComboBox, Input, ListBox, ListBoxItem, Text, useFilter } from "react-aria-components";
import { cx } from "../internal/cx.js";
import { completeEmail, EMAIL_DOMAINS, meantEmail } from "../internal/email-domains.js";
import {
	controlClasses,
	describedBy as describe,
	type FieldProps,
	FieldShell,
	type FieldSize,
	nativeClasses,
} from "../internal/field.js";
import { Floating } from "../internal/floating.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { type Option, OptionBody, type SelectOption, toOption } from "../internal/option-select.js";
import { RAISED } from "../internal/raised.js";
import { useControllable } from "../internal/use-controllable.js";
import { useFieldError } from "../internal/use-field-error.js";
import { useLeave } from "../internal/use-leave.js";
import { useMessages } from "./RegulaMessages.js";

export interface AutocompleteProps extends FieldProps {
	/** What is suggested: texts, or options with supporting text, icon or avatar, as in `Select`. */
	options?: SelectOption[];
	/** What is written (controlled). */
	value?: string;
	/** What is written at the start (uncontrolled). */
	defaultValue?: string;
	/** Called with the text on every change, typed or chosen. */
	onChange?: (value: string) => void;
	/** Called with the option when one is chosen from the list. */
	onSelect?: (option: SelectOption) => void;
	/**
	 * What is written in the field. It never changes what is written by itself.
	 * - `text`: any text, with the suggestions of `options`.
	 * - `email`: an address. It completes the domain after the at sign and, on leaving, asks about a misspelled one.
	 * @default "text"
	 */
	type?: "text" | "email";
	/** Domains that `type="email"` suggests, in order. It brings the usual ones. */
	domains?: string[];
	/**
	 * Shows only the options that contain what is written. `false` shows all of them: for the ones a server has already
	 * searched.
	 * @default true
	 */
	filter?: boolean;
	/** Shows that suggestions are on their way. */
	loading?: boolean;
	/**
	 * Height: `sm` 36 - `md` 40 - `lg` 44.
	 * @default "md"
	 */
	size?: FieldSize;
	/** Icon at the start, 20px. */
	icon?: IconProp;
	/** Example of what to write. It never replaces `label`. */
	placeholder?: string;
	/** Name of the field when the form is sent. */
	name?: string;
	/** What the browser can fill in. With `type="email"`, `email`. */
	autoComplete?: string;
	/** Off: it cannot be written in, and it is not sent. */
	disabled?: boolean;
	/** `id` of the text field. If missing, one is made. */
	id?: string;
	/** Name of the field when it has no visible `label`. */
	"aria-label"?: string;
	/** Texts the component brings, to replace them. */
	labels?: { didYouMean?: (value: string) => string };
	/** The element that takes the focus, to call `focus()` on it. */
	ref?: Ref<HTMLInputElement>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Text field that suggests while the person writes, and takes any other value too. */
export function Autocomplete({
	options = [],
	value,
	defaultValue = "",
	onChange,
	onSelect,
	type = "text",
	domains = EMAIL_DOMAINS,
	filter = true,
	loading,
	size = "md",
	icon,
	placeholder,
	name,
	autoComplete,
	disabled,
	id: givenId,
	"aria-label": ariaLabel,
	labels,
	className,
	label,
	labelAside,
	required,
	hint,
	error: givenError,
	ref,
}: AutocompleteProps) {
	const m = useMessages();
	const autoId = useId();
	const id = givenId ?? autoId;
	const input = useRef<HTMLInputElement>(null);
	useImperativeHandle(ref, () => input.current as HTMLInputElement, []);
	const [text, setText] = useControllable(value, defaultValue, onChange);
	const { error, onInvalidCapture } = useFieldError(givenError, text);
	// The address asked about, so that the question goes away when it changes
	const [asked, setAsked] = useState<string | null>(null);
	const leave = useLeave(() => setAsked(text));
	const { contains } = useFilter({ sensitivity: "base" });
	const email = type === "email";
	const completed = email ? completeEmail(text, domains) : [];
	const items = completed.length
		? completed.map(toOption)
		: options
				.map(toOption)
				.filter((o) => !filter || (contains(o.textValue, text) && o.textValue !== text));
	const meant = email && asked !== null && asked === text ? meantEmail(text, domains) : null;
	const textSize = size === "sm" ? "text-sm" : "text-md";

	return (
		<FieldShell
			id={id}
			label={label}
			labelAside={labelAside}
			required={required}
			hint={hint}
			error={error}
			size={size}
			className={className}
			onInvalidCapture={onInvalidCapture}
		>
			<ComboBox
				inputValue={text}
				onInputChange={setText}
				selectedKey={null}
				onSelectionChange={(key) => {
					const chosen = items.find((o) => o.value === key);
					if (!chosen) return;
					setText(chosen.textValue);
					const original = options.find((o) => toOption(o).value === key);
					onSelect?.(original ?? chosen.textValue);
				}}
				items={items}
				allowsCustomValue
				name={name}
				isDisabled={disabled}
				isRequired={required}
				aria-label={label ? undefined : ariaLabel}
				aria-labelledby={label ? `${id}-label` : undefined}
				aria-describedby={describe(id, { hint, error })["aria-describedby"]}
				onBlur={leave}
				className="group relative flex w-full min-w-0"
			>
				<div className={cx(controlClasses(size, error, disabled), "w-full")}>
					{icon ? (
						<span className="inline-flex flex-none text-fg-quaternary">{iconSlot(icon, 20)}</span>
					) : null}
					<Input
						ref={input}
						id={id}
						type={type}
						aria-invalid={error ? true : undefined}
						autoComplete={autoComplete ?? (email ? "email" : "off")}
						placeholder={placeholder}
						className={nativeClasses(size)}
					/>
					{loading ? (
						<span role="status" className="inline-flex flex-none text-fg-quaternary">
							<Loading02
								size={16}
								aria-hidden="true"
								className="animate-spin motion-reduce:animate-[spin_3s_linear_infinite]"
							/>
							<span className="sr-only">{m.loading}</span>
						</span>
					) : error ? (
						<span className="inline-flex flex-none text-fg-error-secondary">
							<AlertCircle size={16} />
						</span>
					) : null}
				</div>
				<Floating
					placement="bottom start"
					offset={4}
					maxHeight={288}
					className={cx(
						RAISED,
						"z-30 flex w-[var(--trigger-width)] min-w-28 flex-col overflow-hidden rounded-xl font-body shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)] outline-none",
					)}
				>
					<ListBox<Option> className="min-h-0 flex-1 overflow-y-auto py-1 outline-none">
						{(o) => (
							<ListBoxItem
								id={o.value}
								value={o}
								textValue={o.textValue}
								isDisabled={o.disabled}
								className={cx(
									"mx-1.5 my-px flex cursor-pointer items-center gap-2 rounded-md px-2 py-2.5 outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-focused:bg-primary_hover data-hovered:bg-primary_hover",
									textSize,
								)}
							>
								<Text slot="label" className="flex min-w-0 flex-1 items-center gap-2">
									<OptionBody option={o} />
								</Text>
							</ListBoxItem>
						)}
					</ListBox>
				</Floating>
			</ComboBox>
			{email ? (
				<div role="status" className="empty:hidden">
					{meant ? (
						<button
							type="button"
							onClick={() => {
								setText(meant);
								input.current?.focus();
							}}
							className="cursor-pointer rounded-sm border-0 bg-transparent p-0 text-left font-body text-sm font-semibold text-brand-secondary wrap-anywhere outline-none hover:text-brand-secondary_hover focus-visible:shadow-focus-ring"
						>
							{(labels?.didYouMean ?? m.didYouMean)(meant)}
						</button>
					) : null}
				</div>
			) : null}
		</FieldShell>
	);
}
