"use client";

import { type PointerEvent, type ReactNode, useState } from "react";
import { Slider as AriaSlider, SliderThumb, SliderTrack } from "react-aria-components";
import { cx } from "../internal/cx.js";
import { useMessages } from "./RegulaMessages.js";

interface SliderBaseProps {
	/**
	 * Lowest value.
	 * @default 0
	 */
	min?: number;
	/**
	 * Highest value.
	 * @default 100
	 */
	max?: number;
	/**
	 * Step of the arrow keys.
	 * @default 1
	 */
	step?: number;
	/**
	 * Where the value of each handle is shown: `bottom`, below the handle, or `top-floating`, in a bubble above it.
	 * Without `valuePosition`, it is not shown.
	 */
	valuePosition?: "bottom" | "top-floating";
	/** How each value is written in `valuePosition`. By default, the number as it is. */
	format?: (value: number) => ReactNode;
	/**
	 * What a screen reader says for each value, such as "40 %". Without it, the text of `format` or, if there is
	 * none, the number.
	 */
	valueText?: (value: number) => string;
	/** Turns it off: it cannot be moved, and it is not sent. */
	disabled?: boolean;
	/** Name of the field when the form is sent. With `range` two fields go, read with `formData.getAll(name)`. */
	name?: string;
	/** What is being set: "Budget", "Volume". */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

export interface SingleSliderProps extends SliderBaseProps {
	/** `false` for one handle (the default). */
	range?: false;
	/** Current value (controlled). */
	value?: number;
	/**
	 * Value at the start (uncontrolled).
	 * @default 50
	 */
	defaultValue?: number;
	/** Called with the new value as it moves. */
	onChange?: (value: number) => void;
}

export interface RangeSliderProps extends SliderBaseProps {
	/** Two handles: the minimum and the maximum. */
	range: true;
	/** `[min, max]` (controlled). */
	value?: [number, number];
	/**
	 * Values at the start (uncontrolled).
	 * @default [25, 75]
	 */
	defaultValue?: [number, number];
	/** Called with the new `[start, end]` as either handle moves. */
	onChange?: (value: [number, number]) => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the handle of the minimum. @default "Mínimo" */
		min?: string;
		/** Accessible name of the handle of the maximum. @default "Máximo" */
		max?: string;
	};
}

export type SliderProps = SingleSliderProps | RangeSliderProps;

const THUMB =
	"top-1/2 size-6 rounded-full border-2 border-slider-handle-border bg-slider-handle-bg shadow-md outline-none data-focus-visible:shadow-focus-ring";

/** Control deslizante para un valor, o para un rango con dos mandos; flechas, Inicio y Fin con teclado en cada mando. */
export function Slider(props: SliderProps) {
	const m = useMessages();
	const { min = 0, max = 100, step, valuePosition, valueText, disabled, name } = props;
	const { "aria-label": ariaLabel, className } = props;
	const format = props.format ?? ((v: number) => v);
	const spoken = (v: number) => {
		const text = valueText ? valueText(v) : props.format?.(v);
		return typeof text === "string" ? text : undefined;
	};
	const names = props.range ? [props.labels?.min ?? m.sliderMin, props.labels?.max ?? m.sliderMax] : [];
	const controlled = props.value !== undefined;
	// Pulled by the pointer, the handle stays under it. With a click or a key, it slides to its place (STA-003).
	const [pulled, setPulled] = useState(false);
	const slide = pulled
		? undefined
		: "motion-safe:transition-[left,width] motion-safe:duration-150 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";
	const press = (down: PointerEvent) => {
		const move = (e: globalThis.PointerEvent) => {
			if (Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) > 3) setPulled(true);
		};
		const end = () => {
			setPulled(false);
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", end);
			window.removeEventListener("pointercancel", end);
		};
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", end);
		window.addEventListener("pointercancel", end);
	};

	return (
		<AriaSlider
			// React Aria keeps one or two values from the first render: another mode needs a new slider
			key={props.range ? "range" : "single"}
			minValue={min}
			maxValue={max}
			step={step}
			value={props.value}
			defaultValue={
				controlled
					? undefined
					: props.range
						? (props.defaultValue ?? [25, 75])
						: (props.defaultValue ?? 50)
			}
			onChange={(v) => {
				if (props.range) props.onChange?.(v as [number, number]);
				else props.onChange?.(v as number);
			}}
			isDisabled={disabled}
			aria-label={ariaLabel}
			// inline-block como el range nativo: el borde inferior se apoya en la línea base.
			// La burbuja de encima y el texto de debajo sobresalen de la pista: su hueco se reserva con relleno.
			className={cx(
				"inline-block w-full",
				valuePosition === "top-floating" && "pt-[46px]",
				valuePosition === "bottom" && "pb-7.5",
				disabled && "opacity-50",
				className,
			)}
		>
			{/* The track is what the centre of the handle travels, so the value is the one seen; the line takes the 12px of
			    each side back. `before` is the area that answers: 24px tall. */}
			<SliderTrack
				onPointerDownCapture={press}
				className={cx(
					"relative mx-3 h-2 cursor-pointer before:absolute before:-inset-x-3 before:-inset-y-2",
					disabled && "cursor-not-allowed",
				)}
			>
				{({ state }) => {
					// React Aria only takes a number format; the state is new on each render, and the handles read this one
					const numberLabel = state.getThumbValueLabel;
					state.getThumbValueLabel = (i) => spoken(state.values[i] as number) ?? numberLabel(i);
					const percents = (props.range ? [0, 1] : [0]).map((i) => state.getThumbPercent(i));
					const first = percents[0] as number;
					const last = percents[percents.length - 1] as number;
					return (
						<>
							<div className="absolute -inset-x-3 inset-y-0 rounded-full bg-quaternary" />
							<div
								className={cx(
									"absolute inset-y-0 bg-fg-brand-primary",
									props.range ? "rounded-full" : "-left-3 rounded-l-full",
									slide,
								)}
								style={
									props.range
										? { left: `${first * 100}%`, width: `${(last - first) * 100}%` }
										: { width: `calc(${first * 100}% + 12px)` }
								}
							/>
							{percents.map((_, i) => (
								<SliderThumb
									// biome-ignore lint/suspicious/noArrayIndexKey: los mandos son dos, fijos
									key={i}
									index={i}
									name={name}
									aria-label={names[i]}
									className={cx(THUMB, slide)}
								>
									{valuePosition ? (
										// Decorativo: el valor ya lo anuncia el mando
										<span
											aria-hidden="true"
											className={cx(
												"pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-body",
												valuePosition === "bottom"
													? "top-8 -translate-y-1/2 text-md font-medium text-primary"
													: "-top-[38px] rounded-md bg-primary_alt px-2 py-1.5 text-xs font-semibold leading-[18px] text-secondary shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)]",
											)}
										>
											{format(state.values[i] as number)}
										</span>
									) : null}
								</SliderThumb>
							))}
						</>
					);
				}}
			</SliderTrack>
		</AriaSlider>
	);
}
