"use client";

import { type ReactNode, useRef } from "react";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { Indicator, type LastIndicator } from "../internal/indicator.js";
import { useControllable } from "../internal/use-controllable.js";

interface ButtonGroupItemBase {
	/** Identifies the item in `onChange` and in `value`. */
	value: string;
	/** Colour dot before the text (status, like the one in the Figma). */
	dot?: boolean;
	/** The option is dimmed and cannot be chosen. */
	disabled?: boolean;
}

/** An option of the group: with text, or only with an icon. */
export type ButtonGroupItem = ButtonGroupItemBase &
	(
		| {
				/** The text of the option. */
				label?: ReactNode;
				/** An icon before the text. */
				icon?: IconProp;
				iconOnly?: undefined;
		  }
		| {
				/** Icon only: `label` becomes the accessible name and is not seen. */
				iconOnly: IconProp;
				label: string;
				icon?: undefined;
				dot?: undefined;
		  }
	);

interface ButtonGroupBase {
	/** From 2 to 5 short options. */
	items: ButtonGroupItem[];
	/** Height of the group: `md` (40 px, by default) or `sm` (36 px). */
	size?: "sm" | "md";
	/** Dims the whole group: no option can be chosen. */
	disabled?: boolean;
	/** Name of the group for screen readers. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

interface SingleChoice extends ButtonGroupBase {
	/**
	 * `single`: choosing an option leaves the one before. `multiple`: each option goes on and off by itself, and the value
	 * is a list.
	 * @default "single"
	 */
	selection?: "single";
	/** Chosen option (controlled). With `selection="multiple"`, the list of the chosen ones. */
	value?: string;
	/** Option chosen at the start (uncontrolled). With `selection="multiple"`, the list of the chosen ones. */
	defaultValue?: string;
	/** Called with the `value` of the item that was chosen or, with `selection="multiple"`, with the list of the ones that are on. */
	onChange?: (value: string) => void;
}

interface MultipleChoice extends ButtonGroupBase {
	/** Each option goes on and off by itself. */
	selection: "multiple";
	/** Options that are on (controlled). */
	value?: string[];
	/** Options that start on (uncontrolled). */
	defaultValue?: string[];
	/** Called with the options that are on, in the order of `items`. */
	onChange?: (value: string[]) => void;
}

export type ButtonGroupProps = SingleChoice | MultipleChoice;

/** Secondary buttons joined together to choose one option among a few, or several. The chosen has `aria-pressed`. */
export function ButtonGroup({
	items,
	selection,
	value,
	defaultValue,
	onChange,
	size = "md",
	disabled,
	className,
	...rest
}: ButtonGroupProps) {
	const [current, setCurrent] = useControllable<string | string[] | undefined>(value, defaultValue);
	const last: LastIndicator = useRef(null);
	const several = selection === "multiple";
	const isOn = (v: string) => (several ? !!current?.includes(v) : current === v);
	const select = (v: string) => {
		const next = several ? items.map((i) => i.value).filter((i) => isOn(i) !== (i === v)) : v;
		setCurrent(next);
		(onChange as ((value: string | string[]) => void) | undefined)?.(next);
	};
	return (
		<fieldset
			aria-label={rest["aria-label"]}
			disabled={disabled}
			className={cx(
				// The border goes on top: under the buttons, their background covers it
				"relative isolate m-0 inline-flex w-fit min-w-0 max-w-full border-0 bg-primary p-0 rounded-lg shadow-(--shadow-xs-skeuomorphic) after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--border-primary)] after:content-['']",
				className,
			)}
		>
			{/* When it does not fit, the options scroll in here and the border stays still */}
			<div className="flex min-w-0 grow overflow-x-auto rounded-[inherit] [scrollbar-width:none]">
				{items.map((item) => {
					const only = item.iconOnly !== undefined;
					const withIcon = !only && item.icon !== undefined;
					const pad = only
						? size === "md"
							? "justify-center px-3 py-2.5"
							: "justify-center px-2.5 py-2"
						: size === "md"
							? "px-4 py-2.5"
							: withIcon
								? "pl-3 pr-3.5 py-2"
								: "px-3.5 py-2";
					return (
						<button
							key={item.value}
							type="button"
							disabled={item.disabled}
							aria-pressed={isOn(item.value)}
							onClick={() => select(item.value)}
							className={cx(
								"inline-flex",
								size === "md" ? "h-10" : "h-9",
								"shrink-0 cursor-pointer items-center whitespace-nowrap",
								// Wider than its options, as in the menu of a phone, they share the width
								"grow justify-center",
								// In `md` with `icon` the usual gap stays; `sm` and the new items follow the measures
								// of the Figma.
								size === "sm" && withIcon ? "gap-1.5" : "gap-2",
								"relative border-l border-primary",
								pad,
								"font-body text-sm font-semibold text-secondary transition-colors duration-100 first:rounded-l-lg first:border-l-0 last:rounded-r-lg enabled:not-aria-pressed:hover:bg-primary_hover enabled:hover:text-secondary_hover focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-pressed:text-secondary_hover [&_svg]:text-fg-quaternary aria-pressed:[&_svg]:text-fg-quaternary_hover",
							)}
						>
							{several ? (
								<span
									aria-hidden="true"
									className={cx(
										"absolute inset-0 -z-10 rounded-[inherit] bg-secondary_hover motion-safe:transition-opacity motion-safe:duration-200",
										!isOn(item.value) && "opacity-0",
									)}
								/>
							) : isOn(item.value) ? (
								<Indicator
									last={last}
									className="absolute inset-0 -z-10 rounded-[inherit] bg-secondary_hover"
								/>
							) : null}
							{item.dot ? (
								<span
									aria-hidden="true"
									className="size-2.5 shrink-0 rounded-full bg-utility-green-500"
								/>
							) : null}
							{only ? iconSlot(item.iconOnly, 20) : iconSlot(item.icon, 20)}
							{only ? <span className="sr-only">{item.label}</span> : item.label}
						</button>
					);
				})}
			</div>
		</fieldset>
	);
}
