"use client";

import { ChevronDown } from "@untitledui/icons";
import { type ReactNode, useId, useRef, useState } from "react";
import { Button as AriaButton, Dialog, DialogTrigger } from "react-aria-components";
import { cx } from "../internal/cx.js";
import { Floating } from "../internal/floating.js";
import { fullHex } from "../internal/hex.js";
import { useFormReset } from "../internal/use-form-reset.js";
import { ColorPicker, type ColorPickerProps, type ColorPickerTab } from "./ColorPicker.js";
import { useMessages } from "./RegulaMessages.js";

export type ColorPickerDropdownTrigger =
	"swatch-sm" | "swatch-md" | "swatch-button" | "swatch-button-link" | "hex-input" | "select";

export interface ColorPickerDropdownProps {
	/**
	 * The trigger from the Figma: `swatch-sm` (a swatch of 20) - `swatch-md` (28) - `swatch-button` (a button with a
	 * swatch and text) - `swatch-button-link` (the same, with no border) - `hex-input` (a field with a swatch, hex and
	 * opacity) - `select` (a field with a label and the hex).
	 * @default "swatch-button"
	 */
	trigger?: ColorPickerDropdownTrigger;
	/** Colour in hex (controlled). */
	value?: string;
	/** Initial colour in hex. By default, the violet from the Figma. */
	defaultValue?: string;
	/** Opacity, from 0 to 1 (controlled). */
	alpha?: number;
	/**
	 * Opacity at the start, from 0 to 1 (uncontrolled).
	 * @default 1
	 */
	defaultAlpha?: number;
	/** Receives the hex in lowercase with `#` and the opacity on each change. */
	onChange?: (hex: string, alpha: number) => void;
	/**
	 * Text of the button and label of the field; with the swatches alone, their name for screen readers.
	 * @default "Color"
	 */
	label?: string;
	/**
	 * Which tabs the panel shows, in this order. With one, it goes straight to it, with no row of tabs.
	 * @default ["solid", "gradient", "image"]
	 */
	tabs?: ColorPickerTab[];
	/** Props of the `ColorPicker` in the panel: saved swatches, "Añadir", model… */
	pickerProps?: Omit<
		ColorPickerProps,
		| "type"
		| "tabs"
		| "value"
		| "alpha"
		| "defaultValue"
		| "defaultAlpha"
		| "onChange"
		| "onClose"
		| "className"
	>;
	/** Name in the form. Sends the colour in hex: six digits, or eight if it is not opaque. */
	name?: string;
	/** Disables the button. The form does not send it. */
	disabled?: boolean;
	/** Open (controlled). */
	open?: boolean;
	/** Called with `true` or `false` when the panel opens or closes. */
	onOpenChange?: (open: boolean) => void;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// color-fijo: el violeta de ejemplo del Figma (`Color picker dropdown`), color inicial del selector
const FIGMA_VIOLET = "#7f56d9";
const RING = "outline-none focus-visible:shadow-focus-ring disabled:cursor-not-allowed disabled:opacity-50";
const SWATCH = "rounded-full shadow-[inset_0_0_0_1px_var(--border-secondary_alt)]";
const SECONDARY =
	"bg-primary shadow-[var(--shadow-xs-skeuomorphic),inset_0_0_0_1px_var(--border-primary)] not-disabled:hover:bg-primary_hover";
const FIELD = "rounded-lg bg-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)]";

const alphaHex = (alpha: number) =>
	Math.round(alpha * 255)
		.toString(16)
		.padStart(2, "0");

/**
 * Selector de color en un desplegable (Figma `Color picker dropdown`, `12424:15898`): uno de los seis disparadores abre,
 * en un popover, el `ColorPicker` con sus pestañas. Escape o la X lo cierran y el foco vuelve al disparador.
 */
export function ColorPickerDropdown({
	trigger = "swatch-button",
	value,
	defaultValue = FIGMA_VIOLET,
	alpha,
	defaultAlpha = 1,
	onChange,
	label: labelProp,
	tabs,
	pickerProps,
	name,
	disabled,
	open: openProp,
	onOpenChange,
	className,
}: ColorPickerDropdownProps) {
	const m = useMessages();
	const label = labelProp ?? m.color;
	const [innerHex, setInnerHex] = useState(defaultValue);
	const [innerAlpha, setInnerAlpha] = useState(defaultAlpha);
	const [innerOpen, setInnerOpen] = useState(false);
	const hex = fullHex(value ?? innerHex) ?? FIGMA_VIOLET;
	const a = alpha ?? innerAlpha;
	const open = !disabled && (openProp ?? innerOpen);
	const setOpen = (o: boolean) => {
		setInnerOpen(o);
		onOpenChange?.(o);
	};
	const labelId = useId();
	const root = useRef<HTMLDivElement>(null);
	useFormReset(
		() => root.current?.querySelector("button"),
		() => {
			setInnerHex(defaultValue);
			setInnerAlpha(defaultAlpha);
			const first = fullHex(value ?? defaultValue) ?? FIGMA_VIOLET;
			const firstAlpha = alpha ?? defaultAlpha;
			if (first !== hex || firstAlpha !== a) onChange?.(first, firstAlpha);
		},
	);
	const shown = hex.replace("#", "").toUpperCase();
	const percent = `${Math.round(a * 100)}%`;
	const swatch = (size: string) => (
		<span aria-hidden="true" className={cx("shrink-0", SWATCH, size)} style={{ background: hex }} />
	);
	const chevron = (size: number) => <ChevronDown size={size} className="shrink-0 text-fg-quaternary" />;
	const named = `${label}: #${shown}`;

	let button: ReactNode;
	if (trigger === "swatch-sm" || trigger === "swatch-md")
		button = (
			<AriaButton
				isDisabled={disabled}
				aria-label={named}
				className={cx(
					"inline-flex cursor-pointer rounded-full",
					RING,
					trigger === "swatch-sm" ? "size-5" : "size-7",
				)}
			>
				{swatch("size-full")}
			</AriaButton>
		);
	else if (trigger === "swatch-button")
		button = (
			<AriaButton
				isDisabled={disabled}
				className={cx(
					"inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg px-3 py-2 font-body text-sm font-semibold text-secondary",
					SECONDARY,
					RING,
				)}
			>
				{swatch("size-4")}
				<span className="px-0.5">{label}</span>
				<span className="sr-only">{`: #${shown}`}</span>
				{chevron(16)}
			</AriaButton>
		);
	else if (trigger === "swatch-button-link")
		button = (
			<AriaButton
				isDisabled={disabled}
				className={cx(
					"inline-flex cursor-pointer items-center gap-1.5 rounded-sm font-body text-sm font-semibold text-tertiary not-disabled:hover:text-tertiary_hover",
					RING,
				)}
			>
				{swatch("size-4")}
				<span className="inline-flex items-center gap-1">
					{label}
					<span className="sr-only">{`: #${shown}`}</span>
					{chevron(12)}
				</span>
			</AriaButton>
		);
	else if (trigger === "hex-input")
		button = (
			<AriaButton
				isDisabled={disabled}
				className={cx(
					"inline-flex h-9 cursor-pointer items-stretch font-body text-sm text-primary",
					FIELD,
					RING,
				)}
			>
				<span className="flex w-25 items-center gap-2 px-2.5">
					{swatch("size-4")}
					<span className="sr-only">{`${label}: `}</span>
					<span className="truncate">{shown}</span>
				</span>
				<span className="flex w-14 items-center border-l border-primary px-2.5 tabular-nums">
					{percent}
				</span>
			</AriaButton>
		);
	else
		button = (
			<AriaButton
				isDisabled={disabled}
				aria-labelledby={`${labelId} ${labelId}-value`}
				className={cx(
					"flex h-10 w-full cursor-pointer items-center gap-2 px-3 py-2 font-body text-sm font-medium text-primary",
					FIELD,
					RING,
				)}
			>
				{swatch("size-4")}
				<span id={`${labelId}-value`} className="min-w-0 flex-1 truncate text-left">
					#{shown}
				</span>
				{chevron(20)}
			</AriaButton>
		);

	return (
		<div
			ref={root}
			className={cx(
				"inline-flex max-w-full flex-col gap-1.5",
				trigger === "select" && "w-80",
				className,
			)}
		>
			{trigger === "select" ? (
				<span id={labelId} className="font-body text-sm font-medium text-secondary">
					{label}
				</span>
			) : null}
			{name ? (
				<input
					type="hidden"
					name={name}
					disabled={disabled}
					value={a < 1 ? hex + alphaHex(a) : hex}
				/>
			) : null}
			<DialogTrigger isOpen={open} onOpenChange={setOpen}>
				{button}
				<Floating placement="bottom end" offset={8} className="z-30 outline-none">
					<Dialog aria-label={label} className="max-h-[inherit] outline-none">
						<ColorPicker
							{...pickerProps}
							type="solid"
							tabs={tabs}
							value={hex}
							alpha={a}
							onChange={(h, al) => {
								setInnerHex(h);
								if (al !== undefined) setInnerAlpha(al);
								onChange?.(h, al ?? a);
							}}
							onClose={() => setOpen(false)}
							// In a phone, 12px free on each side; in a low window, it scrolls
							className="max-h-[inherit] max-w-[calc(100vw-24px)] overflow-y-auto"
						/>
					</Dialog>
				</Floating>
			</DialogTrigger>
		</div>
	);
}
