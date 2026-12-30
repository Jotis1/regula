"use client";

import { ChevronDown, ChevronUp, Minus, Plus } from "@untitledui/icons";
import { type Ref, type RefObject, useContext, useEffect, useId, useRef, useState } from "react";
import {
	Input as AriaInput,
	Button,
	Group,
	I18nProvider,
	NumberField,
	NumberFieldStateContext,
} from "react-aria-components";
import { flushSync } from "react-dom";
import { cx } from "../internal/cx.js";
import {
	controlClasses,
	type FieldProps,
	FieldShell,
	type FieldSize,
	fieldPadding,
	fieldSeparator,
	nativeClasses,
} from "../internal/field.js";
import { useFieldError } from "../internal/use-field-error.js";
import { useMessages } from "./RegulaMessages.js";

export interface NumberInputProps extends FieldProps {
	/** Current value (controlled). */
	value?: number;
	/** Value at the start (uncontrolled). */
	defaultValue?: number;
	/** Receives the number, or `NaN` if the field is emptied. */
	onChange?: (value: number) => void;
	/** Smallest value allowed. */
	min?: number;
	/** Largest value allowed. */
	max?: number;
	/**
	 * What each step adds or takes away (buttons and arrows). What is written is rounded to the nearest step, counted
	 * from `min`; the `value` it receives is always shown as it is. Without `step`, it goes up one by one, and if
	 * `format` has decimals (currency, percentage...), they are kept.
	 * @default 1
	 */
	step?: number;
	/**
	 * `horizontal`: − and + at the sides. `vertical`: two stacked chevrons at the end.
	 * @default "horizontal"
	 */
	orientation?: "horizontal" | "vertical";
	/**
	 * Height: `sm` 36 - `md` 40 - `lg` 44.
	 * @default "md"
	 */
	size?: FieldSize;
	/** Format of the number (`es-ES` by default): decimals, currency, percentage... */
	format?: Intl.NumberFormatOptions;
	/** Text shown while the field is empty. */
	placeholder?: string;
	/** Disables the control. */
	disabled?: boolean;
	/** Name of the field when the form is sent. */
	name?: string;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the button that lowers the value. @default "Restar" */
		decrement?: string;
		/** Accessible name of the button that raises the value. @default "Sumar" */
		increment?: string;
	};
	/** Id of the control, for a `<label htmlFor>` to point at it. */
	id?: string;
	/** The element that takes the focus, to call `focus()` on it. */
	ref?: Ref<HTMLInputElement>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Each button is as wide as the field is high (40×40 in `md`, like the Figma).
const SQUARE: Record<FieldSize, string> = { sm: "w-9", md: "w-10", lg: "w-11" };
const STEPPER =
	"flex cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-fg-quaternary outline-none transition-colors duration-100 data-hovered:bg-primary_hover data-hovered:text-fg-quaternary_hover data-pressed:bg-primary_hover data-disabled:cursor-not-allowed data-disabled:opacity-50";

const hasDecimals = (format?: Intl.NumberFormatOptions) =>
	format?.style === "currency" ||
	format?.style === "percent" ||
	Boolean(format?.maximumFractionDigits || format?.minimumFractionDigits);

/** `12.50` with a comma: a dot that cannot be the one of the thousands. `1.500` stays as it is. */
const readDot = (text: string) =>
	/^[^.,]*\.[^.,]*$/.test(text) && !/^\D*[1-9]\d{0,2}\.\d{3}\D*$/.test(text)
		? text.replace(".", ",")
		: text;

/** Puts the decimal comma in what is written just before React Aria reads it. */
function DecimalDot({ field, locale }: { field: RefObject<HTMLElement | null>; locale: string }) {
	const state = useContext(NumberFieldStateContext);
	const latest = useRef(state);
	useEffect(() => {
		latest.current = state;
	});
	useEffect(() => {
		const group = field.current;
		const thousands = new Intl.NumberFormat(locale)
			.formatToParts(1234567)
			.find((p) => p.type === "group")?.value;
		if (!group || thousands !== ".") return;
		const read = (e: Event) => {
			const typing =
				e instanceof KeyboardEvent && !/^(Enter|ArrowUp|ArrowDown|PageUp|PageDown)$/.test(e.key);
			const text = latest.current?.inputValue ?? "";
			if (typing || readDot(text) === text) return;
			// React Aria reads the number in this same event, from what is already drawn
			flushSync(() => latest.current?.setInputValue(readDot(text)));
		};
		const events = ["focusout", "keydown", "pointerdown"];
		for (const name of events) group.addEventListener(name, read);
		return () => {
			for (const name of events) group.removeEventListener(name, read);
		};
	}, [field, locale]);
	return null;
}

/** Whether a value falls on a step that starts at `from`. */
const onStep = (value: number, from: number, step: number) => {
	const steps = (value - from) / step;
	// The error of a division grows with its result: 113791.93 is on a step of 0.01
	return Math.abs(steps - Math.round(steps)) < 1e-9 + Math.abs(steps) * 1e-12;
};

/** Number field with buttons to subtract and add, minimum, maximum and step, in `es-ES` format. */
export function NumberInput({
	label,
	labelAside,
	required,
	hint,
	error: givenError,
	value,
	defaultValue,
	onChange,
	min,
	max,
	step,
	orientation = "horizontal",
	size = "md",
	format,
	placeholder,
	disabled,
	name,
	labels,
	id: givenId,
	className,
	ref,
}: NumberInputProps) {
	const m = useMessages();
	const decrementLabel = labels?.decrement ?? m.decrement;
	const incrementLabel = labels?.increment ?? m.increment;
	const autoId = useId();
	const id = givenId ?? autoId;
	const { error, clearError, onInvalidCapture } = useFieldError(givenError, value);
	const message = typeof error === "string" && error ? error : hint;
	const field = useRef<HTMLDivElement>(null);
	const given = value ?? defaultValue;
	const [inner, setInner] = useState(defaultValue ?? Number.NaN);
	const off = step && min != null && given != null && !onStep(given, min, step);
	// React Aria counts the steps from `min` and would show another number. If it falls on a step from 0, they start there
	const fromZero = off && onStep(given, 0, step);
	const vertical = orientation === "vertical";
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
			<I18nProvider locale={m.locale}>
				<NumberField
					// Always controlled: with `validate`, React Aria would keep a number out of the limits
					value={value ?? inner}
					defaultValue={defaultValue}
					onChange={(typed) => {
						const next = Math.min(Math.max(typed, min ?? -Infinity), max ?? Infinity);
						clearError();
						if (value === undefined) setInner(next);
						onChange?.(next);
					}}
					minValue={fromZero ? Math.ceil(min / step) * step : min}
					commitBehavior={off && !fromZero ? "validate" : "snap"}
					maxValue={max}
					step={step ?? (hasDecimals(format) ? undefined : 1)}
					// It changed the number of whoever was only going down the page
					isWheelDisabled
					formatOptions={format}
					isDisabled={disabled}
					isRequired={required}
					name={name}
					id={id}
					aria-labelledby={label ? `${id}-label` : undefined}
				>
					{/* As in the field: these references win over those of React Aria, which in the server HTML would point to its
					    label and its description, which do not exist here. */}
					<Group
						ref={field}
						aria-labelledby={label ? `${id}-label` : ""}
						aria-describedby={message ? `${id}-hint` : ""}
						className={controlClasses(size, error, disabled, true)}
					>
						<DecimalDot field={field} locale={m.locale} />
						{vertical ? null : (
							<Button
								slot="decrement"
								aria-label={decrementLabel}
								className={cx(STEPPER, SQUARE[size], "self-stretch border-r border-primary")}
							>
								<Minus size={20} />
							</Button>
						)}
						<div
							className={cx(
								"flex min-w-0 flex-1 items-center self-stretch",
								fieldPadding(size),
							)}
						>
							{/* FieldShell paints the hint and the error. In the server HTML, React Aria would add to aria-describedby the
							    ids of its description and its error, which do not exist here: this value wins over its own (empty,
							    without a hint). */}
							<AriaInput
								ref={ref}
								placeholder={placeholder}
								// The browser gives it 20 letters: with the buttons, it is wider than a phone
								size={8}
								aria-invalid={error ? true : undefined}
								aria-describedby={message ? `${id}-hint` : ""}
								className={nativeClasses(size)}
							/>
						</div>
						{vertical ? (
							<div className={cx("flex w-7 flex-none flex-col self-stretch", fieldSeparator)}>
								<Button
									slot="increment"
									aria-label={incrementLabel}
									className={cx(STEPPER, "flex-1 border-b border-primary")}
								>
									<ChevronUp size={12} />
								</Button>
								<Button
									slot="decrement"
									aria-label={decrementLabel}
									className={cx(STEPPER, "flex-1")}
								>
									<ChevronDown size={12} />
								</Button>
							</div>
						) : (
							<Button
								slot="increment"
								aria-label={incrementLabel}
								className={cx(STEPPER, SQUARE[size], "self-stretch", fieldSeparator)}
							>
								<Plus size={20} />
							</Button>
						)}
					</Group>
				</NumberField>
			</I18nProvider>
		</FieldShell>
	);
}
