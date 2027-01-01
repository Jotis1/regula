import type { ReactNode } from "react";
import { cx } from "./cx.js";

export type ChoiceSize = "sm" | "md";

// Common pieces of Checkbox, Radio, RadioGroup and Toggle: wrapping label, box and texts.
export const choiceLabel = (size: ChoiceSize) =>
	cx(
		"group relative inline-flex cursor-pointer items-start font-body has-[:disabled]:cursor-not-allowed data-disabled:cursor-not-allowed",
		size === "md" ? "gap-3" : "gap-2",
	);

/** The real input, invisible but focusable; the box next to it is rendered with `peer-*`. */
export const hiddenInput = "peer absolute size-px opacity-0";

/** Box of 16 or 20px that goes down 2px to line up with the first line. */
export const choiceBox = (size: ChoiceSize, radio: boolean) =>
	cx(
		// The box follows a smaller radius of the app, but never a rounder one: it would look like a radio
		"mt-0.5 inline-flex flex-none items-center justify-center bg-primary text-fg-white transition-[background-color] duration-150 shadow-[inset_0_0_0_1px_var(--border-primary)]",
		size === "md" ? "size-5 rounded-[min(6px,calc(var(--radius-lg)*0.6))]" : "size-4 rounded-sm",
		radio && "rounded-full",
	);

// The mark is drawn on choosing and fades whole on removing it: erased stroke by stroke, the round tip would leave a
// dot. The stroke of the check measures 22.6. `_NATIVE` looks at the `:checked` of the input and `_ARIA`, at the
// `data-selected` of React Aria.
const MARK =
	"inline-flex opacity-0 [stroke-dasharray:23] [stroke-dashoffset:23] motion-safe:[transition:opacity_160ms,stroke-dashoffset_0s_160ms]";
export const CHECK_NATIVE = `${MARK} group-has-[:checked]:opacity-100 group-has-[:checked]:[stroke-dashoffset:0] motion-safe:group-has-[:checked]:[transition:opacity_60ms,stroke-dashoffset_200ms_cubic-bezier(.2,.7,.2,1)]`;
export const CHECK_ARIA = `${MARK} group-data-selected:opacity-100 group-data-selected:[stroke-dashoffset:0] motion-safe:group-data-selected:[transition:opacity_60ms,stroke-dashoffset_200ms_cubic-bezier(.2,.7,.2,1)]`;
const DOT =
	"scale-0 opacity-0 motion-safe:transition-[scale,opacity] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";
export const DOT_NATIVE = `${DOT} group-has-[:checked]:scale-100 group-has-[:checked]:opacity-100`;
export const DOT_ARIA = `${DOT} group-data-selected:scale-100 group-data-selected:opacity-100`;

/** White dot of the checked radio: 6px, 8px in `md`. */
export const radioDot = (size: ChoiceSize) =>
	cx("rounded-full bg-fg-white", size === "md" ? "size-2" : "size-1.5");

interface ChoiceTextProps {
	label?: ReactNode;
	hint?: ReactNode;
	size: ChoiceSize;
	className?: string;
}

/** Label (`text-secondary` medium) and supporting text (`text-tertiary`); 16px in `md`. */
export function ChoiceText({ label, hint, size, className }: ChoiceTextProps) {
	if (!label && !hint) return null;
	const text = size === "md" ? "text-md" : "text-sm";
	return (
		<span className={cx("flex flex-col", size === "md" && "gap-0.5", className)}>
			{label ? <span className={cx(text, "font-medium text-secondary")}>{label}</span> : null}
			{hint ? <span className={cx(text, "font-normal text-tertiary")}>{hint}</span> : null}
		</span>
	);
}
