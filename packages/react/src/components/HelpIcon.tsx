"use client";

import { HelpCircle } from "@untitledui/icons";
import { type ComponentProps, type ReactNode, useContext, useEffect, useRef } from "react";
import { TooltipTriggerStateContext } from "react-aria-components";
import type { BubbleAlign, BubbleSide } from "../internal/bubble.js";
import { cx } from "../internal/cx.js";
import { useMessages } from "./RegulaMessages.js";
import { Tooltip } from "./Tooltip.js";

export interface HelpIconProps {
	/** Primera línea del tooltip. Si es texto, también da nombre al botón («Ayuda: título»). */
	title: ReactNode;
	/** Segunda línea del tooltip, en `tooltip-supporting-text`. */
	text?: ReactNode;
	/**
	 * Lado del icono en el que sale el tooltip.
	 * @default "top"
	 */
	placement?: BubbleSide;
	/**
	 * Flecha del tooltip: `center`, `start`, `end` o `false`.
	 * @default "center"
	 */
	arrow?: BubbleAlign | false;
	/** Nombre del botón si `title` no es texto. Por defecto, «Ayuda: <título>». */
	label?: string;
	/** Fuerza el tooltip visible (vistas previas y capturas). */
	open?: boolean;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * A tooltip does not open on touch, because its button already does something else. This one does nothing else, so a tap
 * opens it, and another one, or one anywhere else, closes it.
 */
function HelpButton({ onPointerDown, onClick, ...rest }: ComponentProps<"button">) {
	const state = useContext(TooltipTriggerStateContext);
	const button = useRef<HTMLButtonElement | null>(null);
	// Whether the tap that is under way found it open; null when it is not a tap
	const tap = useRef<boolean | null>(null);
	const isOpen = state?.isOpen;
	useEffect(() => {
		if (!isOpen) return;
		const outside = (e: PointerEvent) => {
			if (!button.current?.contains(e.target as Node)) state?.close(true);
		};
		document.addEventListener("pointerdown", outside, true);
		return () => document.removeEventListener("pointerdown", outside, true);
	}, [isOpen, state]);
	const { ref } = rest;
	return (
		<button
			type="button"
			{...rest}
			ref={(el) => {
				button.current = el;
				if (typeof ref === "function") return ref(el);
				if (ref) ref.current = el;
			}}
			onPointerDown={(e) => {
				tap.current = e.pointerType === "mouse" ? null : !!isOpen;
				// React Aria closes it here
				onPointerDown?.(e);
			}}
			onClick={(e) => {
				onClick?.(e);
				if (tap.current === false) state?.open(true);
				tap.current = null;
			}}
		/>
	);
}

/**
 * Icono de ayuda de 16px que abre un tooltip al pasar el ratón, al enfocarlo o al tocarlo, junto a una etiqueta o un campo.
 */
export function HelpIcon({ title, text, placement, arrow, label, open, className }: HelpIconProps) {
	const m = useMessages();
	const name = label ?? (typeof title === "string" ? m.help(title) : m.help(""));
	return (
		<Tooltip title={title} text={text} placement={placement} arrow={arrow} open={open}>
			<HelpButton
				aria-label={name}
				className={cx(
					"relative inline-flex cursor-help before:absolute before:-inset-1 rounded-full border-0 bg-transparent p-0 text-fg-quaternary transition-colors duration-100 hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none",
					className,
				)}
			>
				<HelpCircle size={16} />
			</HelpButton>
		</Tooltip>
	);
}
