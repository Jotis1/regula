"use client";

import { AlertCircle, Calendar, Eye, EyeOff } from "@untitledui/icons";
import {
	type ChangeEvent,
	type HTMLInputTypeAttribute,
	type InputHTMLAttributes,
	type MouseEventHandler,
	type ReactNode,
	type Ref,
	useId,
	useImperativeHandle,
	useRef,
	useState,
} from "react";
import { cx } from "../internal/cx.js";
import {
	addonClasses,
	controlClasses,
	describedBy,
	type FieldProps,
	FieldShell,
	type FieldSize,
	fieldPadding,
	fieldSeparator,
	nativeClasses,
} from "../internal/field.js";
import { DynIcon, type IconProp, iconSlot } from "../internal/icon.js";
import { OptionSelect, type SelectOption } from "../internal/option-select.js";
import { useFormReset } from "../internal/use-form-reset.js";
import { useMessages } from "./RegulaMessages.js";

/** Dropdown inside the field: dialling code, currency... Its value is separate from the text. */
export interface InputAddonSelect {
	/** Short list of options, as in `Select` (text, or with supporting text, an icon, an avatar or a dot). */
	options: SelectOption[];
	/** Selected option (controlled). */
	value?: string;
	/** Option selected at the start (uncontrolled). */
	defaultValue?: string;
	/** Called with the value of the option that was chosen. */
	onChange?: (value: string) => void;
	/** Accessible name of the dropdown (e.g. "Dialling code"). Required: it has no visible label. */
	label: string;
	/** Name of the field when the form is sent. */
	name?: string;
}

/** Card networks that `type="card"` recognises from the start of the number. */
export type CardNetwork =
	"visa" | "mastercard" | "amex" | "discover" | "diners" | "jcb" | "unionpay" | "maestro";

/** Network of a card by its first digits, or `undefined` if it is not known yet. */
export function detectCardNetwork(number: string): CardNetwork | undefined {
	const n = number.replace(/\D/g, "");
	if (/^4/.test(n)) return "visa";
	if (/^3[47]/.test(n)) return "amex";
	if (/^(5[1-5]|2(2[2-9][1-9]|2[3-9]\d|[3-6]\d\d|7[01]\d|720))/.test(n)) return "mastercard";
	if (/^35(2[89]|[3-8])/.test(n)) return "jcb";
	if (/^(36|30[0-5]|3095|38|39)/.test(n)) return "diners";
	if (/^(6011|65|64[4-9])/.test(n)) return "discover";
	if (/^62/.test(n)) return "unionpay";
	if (/^(50|5[6-8]|6304|67)/.test(n)) return "maestro";
	return undefined;
}

/** Leaves only the digits (up to 19) and groups them in fours. */
export function formatCardNumber(value: string): string {
	return (
		value
			.replace(/\D/g, "")
			.slice(0, 19)
			.match(/.{1,4}/g)
			?.join(" ") ?? ""
	);
}

const digitsIn = (text: string) => text.replace(/\D/g, "").length;

/** Button attached to the right of the field, sharing its edge (`Trailing button` in Figma). */
export interface InputTrailingButton {
	/** The text of the button. */
	label: ReactNode;
	/** 20px icon before the text. */
	icon?: IconProp;
	/** Called when the button is pressed. */
	onClick?: MouseEventHandler<HTMLButtonElement>;
}

/** The texts that the component brings, to replace or translate them. */
export interface InputLabels {
	/** Text of the button of `type="file"`. @default "Elegir archivo" */
	chooseFile: string;
	/** Text of `type="file"` without a file. @default "Ningún archivo seleccionado" */
	noFile: string;
	/** Accessible name of the calendar button of `type="datetime-local"`. @default "Elegir fecha" */
	picker: string;
	/** Accessible name of the button that shows the password. @default "Mostrar contraseña" */
	showPassword: string;
	/** Accessible name of the button that hides the password. @default "Ocultar contraseña" */
	hidePassword: string;
}

export interface InputProps
	extends FieldProps,
		Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix" | "type"> {
	/**
	 * Like the native one, plus `card`: a card number that groups the digits in fours and shows the network it detects
	 * (`cardLogos`). `datetime-local` paints the date and time with the calendar icon, and `file` the file field with
	 * the "Elegir archivo" button.
	 */
	type?: HTMLInputTypeAttribute | "card";
	/**
	 * Logo of each network for `type="card"`, such as a node from `@jotis-me/assets/payments`. The package does not
	 * import them. Without the one of the detected network, none is painted.
	 */
	cardLogos?: Partial<Record<CardNetwork, ReactNode>>;
	/** Button after the field, attached to it (copy, apply...). */
	trailingButton?: InputTrailingButton;
	/** The texts that the component brings, to replace or translate them. */
	labels?: Partial<InputLabels>;
	/**
	 * Height: `sm` 36 - `md` 40 - `lg` 44. In `md` and `lg` the value is at 16px so that iOS does not zoom in.
	 * @default "md"
	 */
	size?: FieldSize;
	/** Leading icon, 20px in `fg-quaternary`. */
	iconLeading?: IconProp;
	/** Trailing icon, 16px. With an error, the alert one replaces it. */
	iconTrailing?: IconProp;
	/**
	 * Fixed text before the value (`https://`), in `text-tertiary` and separated by a border. It is not part of the
	 * value.
	 */
	prefix?: ReactNode;
	/** Dropdown before the value, with no separator (dialling code). */
	leadingSelect?: InputAddonSelect;
	/** Dropdown after the value, with no separator (currency). */
	trailingSelect?: InputAddonSelect;
	/**
	 * With `type="password"`, a button to show or hide what is written.
	 * @default true
	 */
	revealable?: boolean;
	/** The `<input>`, to call `focus()` on it or read what is written. */
	ref?: Ref<HTMLInputElement>;
}

function AddonSelect({
	select,
	size,
	position,
	disabled,
}: {
	select: InputAddonSelect;
	size: FieldSize;
	position: "leading" | "trailing";
	disabled?: boolean;
}) {
	const { options, value, defaultValue, onChange, label, name } = select;
	return (
		<OptionSelect
			variant="addon"
			position={position}
			size={size}
			options={options}
			value={value}
			defaultValue={defaultValue}
			onChange={onChange}
			name={name}
			disabled={disabled}
			aria-label={label}
		/>
	);
}

/** Single-line text field with label, hint and error, in three heights. */
export function Input({
	label,
	labelAside,
	required,
	hint,
	error,
	size = "md",
	iconLeading,
	iconTrailing,
	prefix,
	leadingSelect,
	trailingSelect,
	revealable = true,
	cardLogos,
	trailingButton,
	labels,
	id: givenId,
	className,
	disabled,
	type,
	ref,
	...rest
}: InputProps) {
	const m = useMessages();
	const chooseFileLabel = labels?.chooseFile ?? m.chooseFile;
	const noFileLabel = labels?.noFile ?? m.noFileChosen;
	const pickerLabel = labels?.picker ?? m.pickDate;
	const autoId = useId();
	const id = givenId ?? autoId;
	const inputRef = useRef<HTMLInputElement>(null);
	useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);
	const [revealed, setRevealed] = useState(false);
	const [cardText, setCardText] = useState(() =>
		formatCardNumber(String(rest.value ?? rest.defaultValue ?? "")),
	);
	const [fileName, setFileName] = useState("");
	const password = type === "password" && revealable;
	const card = type === "card";
	const file = type === "file";
	const dateTime = type === "datetime-local";
	const split =
		prefix != null || leadingSelect != null || trailingSelect != null || trailingButton != null || file;

	// Card: the value shown is grouped, and so is the one that the user of the component gets (`e.target.value`)
	const cardValue = card && rest.value !== undefined ? formatCardNumber(String(rest.value)) : cardText;
	const network = card ? detectCardNetwork(cardValue) : undefined;
	const logo = network ? cardLogos?.[network] : undefined;
	const onCardChange = (e: ChangeEvent<HTMLInputElement>) => {
		const input = e.target;
		const caret = digitsIn(input.value.slice(0, input.selectionStart ?? undefined));
		const next = formatCardNumber(input.value);
		input.value = next;
		// Writing the value sends the caret to the end: back behind the same digit
		let at = 0;
		while (digitsIn(next.slice(0, at)) < caret && at < next.length) at++;
		input.setSelectionRange(at, at);
		setCardText(next);
		rest.onChange?.(e);
	};
	const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
		setFileName(
			Array.from(e.target.files ?? [])
				.map((f) => f.name)
				.join(", "),
		);
		rest.onChange?.(e);
	};

	useFormReset(
		() => inputRef.current,
		() => {
			setFileName("");
			setCardText(formatCardNumber(String(rest.defaultValue ?? "")));
		},
	);

	const nativeProps = card
		? {
				...rest,
				type: "text" as const,
				inputMode: "numeric" as const,
				autoComplete: rest.autoComplete ?? "cc-number",
				placeholder: rest.placeholder ?? "0000 0000 0000 0000",
				maxLength: 23,
				value: cardValue,
				defaultValue: undefined,
				onChange: onCardChange,
			}
		: file
			? { ...rest, type: "file" as const, onChange: onFileChange }
			: { ...rest, type: password && revealed ? "text" : type };

	const { type: nativeType, ...nativeRest } = nativeProps;

	const leading =
		card && logo ? (
			<span
				aria-hidden="true"
				className="inline-flex h-6 w-[34px] flex-none items-center justify-center overflow-hidden rounded-xs bg-fg-white shadow-[inset_0_0_0_1px_var(--border-secondary)] [&>*]:h-full [&>*]:w-full"
			>
				{logo}
			</span>
		) : dateTime && !iconLeading ? (
			<button
				type="button"
				aria-label={pickerLabel}
				disabled={disabled}
				onClick={() => inputRef.current?.showPicker?.()}
				className="inline-flex flex-none cursor-pointer rounded-sm border-0 bg-transparent p-0 text-fg-quaternary transition-colors duration-100 hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed"
			>
				<Calendar size={20} />
			</button>
		) : iconLeading ? (
			iconSlot(iconLeading, 20)
		) : null;

	const field = (
		<>
			{file ? null : leading}
			<input
				ref={inputRef}
				id={id}
				type={nativeType}
				required={required}
				disabled={disabled}
				{...describedBy(id, { hint, error })}
				{...nativeRest}
				className={
					file
						? "peer sr-only"
						: cx(
								nativeClasses(size),
								// The date and the time go in the text colour, and the button in front paints the native calendar
								dateTime &&
									"[&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-datetime-edit]:text-primary",
								// A secret: mono, and its dots apart. The placeholder keeps the font of any other field
								type === "password" && "not-placeholder-shown:font-mono",
								nativeType === "password" && "not-placeholder-shown:tracking-[0.2em]",
							)
				}
			/>
			{file ? (
				<span
					className={cx(
						"min-w-0 flex-1 truncate",
						size === "sm" ? "text-sm" : "text-md",
						fileName ? "text-primary" : "text-placeholder",
					)}
				>
					{fileName || noFileLabel}
				</span>
			) : null}
			{error ? (
				<span className="inline-flex text-fg-error-secondary">
					<AlertCircle size={16} />
				</span>
			) : iconTrailing && !password ? (
				<span className="inline-flex">{iconSlot(iconTrailing, 16)}</span>
			) : null}
			{password ? (
				<button
					type="button"
					aria-label={
						revealed
							? (labels?.hidePassword ?? m.hidePassword)
							: (labels?.showPassword ?? m.showPassword)
					}
					disabled={disabled}
					onClick={() => setRevealed((r) => !r)}
					className="inline-flex flex-none cursor-pointer rounded-sm border-0 bg-transparent p-0 text-fg-quaternary transition-colors duration-100 hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed"
				>
					<DynIcon icon={revealed ? EyeOff : Eye} size={16} />
				</button>
			) : null}
		</>
	);

	// Button joined to the field: that of the file (which opens the file picker) or that of `trailingButton`
	const buttonClasses = cx(
		"inline-flex flex-none cursor-pointer items-center gap-1 self-stretch border-0 bg-transparent px-3.5 font-body font-semibold text-secondary outline-none transition-colors duration-100 hover:bg-primary_hover hover:text-secondary_hover focus-visible:shadow-[inset_0_0_0_2px_var(--border-brand)] disabled:cursor-not-allowed",
		size === "sm" ? "text-sm" : "text-sm",
		fieldSeparator,
	);
	const endButton = file ? (
		// The native field itself opens the file picker (with the keyboard, Space or Enter): this button is for the mouse
		<button
			type="button"
			tabIndex={-1}
			aria-hidden="true"
			disabled={disabled}
			onClick={() => inputRef.current?.click()}
			className={buttonClasses}
		>
			{chooseFileLabel}
		</button>
	) : trailingButton ? (
		<button type="button" disabled={disabled} onClick={trailingButton.onClick} className={buttonClasses}>
			{trailingButton.icon ? iconSlot(trailingButton.icon, 20) : null}
			{trailingButton.label}
		</button>
	) : null;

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
		>
			{split ? (
				<div
					data-field-box={trailingButton ? "" : undefined}
					className={controlClasses(size, error, disabled, true)}
				>
					{leadingSelect ? (
						<AddonSelect
							select={leadingSelect}
							size={size}
							position="leading"
							disabled={disabled}
						/>
					) : null}
					{prefix != null ? <span className={addonClasses(size)}>{prefix}</span> : null}
					<div
						className={cx(
							"flex min-w-0 flex-1 items-center self-stretch",
							// Room to write in, however long the option is
							(leadingSelect || trailingSelect) && "min-w-24",
							fieldPadding(size),
							prefix != null && fieldSeparator,
							leadingSelect && prefix == null && "pl-2.5",
							trailingSelect && "pr-0",
						)}
					>
						{field}
					</div>
					{trailingSelect ? (
						<AddonSelect
							select={trailingSelect}
							size={size}
							position="trailing"
							disabled={disabled}
						/>
					) : null}
					{endButton}
				</div>
			) : (
				<div className={controlClasses(size, error, disabled)}>{field}</div>
			)}
		</FieldShell>
	);
}
