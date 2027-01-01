"use client";

import {
	type ClipboardEvent,
	type KeyboardEvent,
	type Ref,
	useEffect,
	useId,
	useImperativeHandle,
	useRef,
	useState,
} from "react";
import { cx } from "../internal/cx.js";
import { type FieldProps, FieldShell, type FieldSize } from "../internal/field.js";
import { useFormReset } from "../internal/use-form-reset.js";
import { useMessages } from "./RegulaMessages.js";

export interface VerificationCodeInputProps extends FieldProps {
	/**
	 * Number of digits. With 6, a decorative hyphen is painted between the third and the fourth.
	 * @default 6
	 */
	digits?: 4 | 6;
	/**
	 * Boxes of 64 (`sm`), 80 (`md`) or 96px (`lg`).
	 * @default "md"
	 */
	size?: FieldSize;
	/** The code typed, without gaps. */
	value?: string;
	/** Code at the start (uncontrolled). */
	defaultValue?: string;
	/** Called on every change, with the code typed so far (without gaps). */
	onChange?: (code: string) => void;
	/** Called when the last empty box is filled, and whenever a whole code is pasted or autofilled. */
	onComplete?: (code: string) => void;
	/** Disables the control. */
	disabled?: boolean;
	/** Name of the field when the form is sent. */
	name?: string;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of each box. By default, "Dígito 1 de 6". */
		digit?: (n: number, total: number) => string;
	};
	/** Focuses the first digit when it appears. */
	autoFocus?: boolean;
	/** Id of the control, for a `<label htmlFor>` to point at it. */
	id?: string;
	/** The first box, to call `focus()` on it. */
	ref?: Ref<HTMLInputElement>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// Fluid: each box has the width of its size and shrinks when the row does not fit (a Card, a 360px phone). Its own
// width is fixed, not taken from the content, so a centred field keeps the full size. The digit scales with the box
// (`cqi`, the box's width) in the same ratio as the design, and never grows past the size's own font.
const BOX: Record<FieldSize, string> = { sm: "w-16", md: "w-20", lg: "w-24" };
const CELL: Record<FieldSize, string> = {
	sm: "rounded-[calc(var(--radius-xl)-2px)] [font-size:min(var(--text-display-lg),75cqi)]",
	md: "rounded-xl [font-size:min(var(--text-display-lg),60cqi)]",
	lg: "rounded-xl [font-size:min(var(--text-display-xl),62.5cqi)]",
};
// At rest with a 1px border; with a digit or with focus, 2px in border-brand (no outer ring).
const BORDER =
	"shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] [&:not(:placeholder-shown)]:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] focus:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)]";
const BORDER_ERROR =
	"shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-error_subtle)] [&:not(:placeholder-shown)]:shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-error_subtle)] focus:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-error)]";

const cellsOf = (code: string, n: number) =>
	Array.from({ length: n }, (_, i) => code.replace(/\D/g, "")[i] ?? "");

/** Verification code of 4 or 6 digits, one box per digit, with paste and autofill. */
export function VerificationCodeInput({
	label,
	labelAside,
	required,
	hint,
	error,
	digits = 6,
	size = "md",
	value,
	defaultValue = "",
	onChange,
	onComplete,
	disabled,
	name,
	labels,
	autoFocus,
	id: givenId,
	className,
	ref,
}: VerificationCodeInputProps) {
	const m = useMessages();
	const digitLabel = labels?.digit ?? m.digitOf;
	const autoId = useId();
	const id = givenId ?? autoId;
	const [stored, setInner] = useState(() => cellsOf(value ?? defaultValue, digits));
	// `digits` can change after the first render: the boxes go with it, and the gaps stay
	const inner =
		stored.length === digits ? stored : Array.from({ length: digits }, (_, i) => stored[i] ?? "");
	// The code of the parent has no gaps: while it says the same as the boxes, they keep theirs, so that erasing a digit
	// does not move the others
	const given = value === undefined ? inner : cellsOf(value, digits);
	const cells = inner.length === given.length && inner.join("") === given.join("") ? inner : given;
	const refs = useRef<(HTMLInputElement | null)[]>([]);
	useImperativeHandle(ref, () => refs.current[0] as HTMLInputElement, []);
	const message = typeof error === "string" && error ? error : hint;

	const focus = (i: number) => {
		const el = refs.current[Math.max(0, Math.min(digits - 1, i))];
		el?.focus();
		el?.select();
	};
	// The boxes written again since the last time the code was reported
	const rewritten = useRef(new Set<number>());
	/** `from` and `count`: the boxes just written. With all of them, the code is reported even if there was another one. */
	const commit = (next: string[], from = 0, count = 0) => {
		const wasComplete = cells.every(Boolean);
		for (let i = from; i < from + count; i++) rewritten.current.add(i);
		const whole = next.every((_, i) => rewritten.current.has(i));
		setInner(next);
		const code = next.join("");
		onChange?.(code);
		if ((whole || !wasComplete) && next.every(Boolean)) {
			rewritten.current.clear();
			onComplete?.(code);
		}
	};
	// The app empties a wrong code: what is typed next starts in the first box
	useEffect(() => {
		if (value !== "" || !inner.some(Boolean)) return;
		setInner(inner.map(() => ""));
		rewritten.current.clear();
		if (refs.current.some((el) => el && el === document.activeElement)) refs.current[0]?.focus();
	}, [value, inner]);
	useFormReset(
		() => refs.current[0],
		() => {
			if (value !== undefined) return;
			const next = cellsOf(defaultValue, digits);
			rewritten.current.clear();
			setInner(next);
			onChange?.(next.join(""));
		},
	);
	// Shares out the digits of `text` from box `i` on (typing, paste or autofill).
	const fill = (i: number, text: string) => {
		const typed = text.replace(/\D/g, "");
		if (!typed) return;
		const from = typed.length >= digits ? 0 : i;
		const next = [...cells];
		const count = Math.min(typed.length, digits - from);
		for (let k = 0; k < count; k++) next[from + k] = typed[k] as string;
		commit(next, from, count);
		focus(from + typed.length);
	};
	const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Backspace") {
			e.preventDefault();
			const next = [...cells];
			if (cells[i]) {
				next[i] = "";
				commit(next);
			} else if (i > 0) {
				next[i - 1] = "";
				commit(next);
				focus(i - 1);
			}
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			focus(i - 1);
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			focus(i + 1);
		}
	};
	const onPaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
		const text = e.clipboardData?.getData("text") ?? "";
		// Without readable data, the browser pastes the text into the box and it is shared out from `onChange`.
		if (!text) return;
		e.preventDefault();
		fill(i, text);
	};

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
			<fieldset
				aria-labelledby={label ? `${id}-label` : undefined}
				aria-describedby={message ? `${id}-hint` : undefined}
				className={cx(
					"m-0 flex min-w-0 items-center border-0 p-0",
					size === "sm" ? "gap-2" : "gap-3",
				)}
			>
				{cells.map((cell, i) => (
					// The boxes are fixed: the index is their identity.
					// biome-ignore lint/suspicious/noArrayIndexKey: fixed position of each digit
					<span key={i} className="contents">
						{digits === 6 && i === 3 ? (
							<span
								aria-hidden="true"
								className={cx(
									// No height of its own: at a narrow width its 60px glyph would make the row taller than the boxes
									"flex h-0 shrink-0 items-center justify-center font-display text-display-xl leading-none font-medium text-utility-neutral-300",
									size === "sm" ? "w-7" : "w-5",
								)}
							>
								-
							</span>
						) : null}
						<span className={cx("@container min-w-0", BOX[size])}>
							<input
								ref={(el) => {
									refs.current[i] = el;
								}}
								id={i === 0 ? id : `${id}-${i + 1}`}
								aria-label={digitLabel(i + 1, digits)}
								aria-invalid={error ? true : undefined}
								inputMode="numeric"
								pattern="[0-9]*"
								autoComplete={i === 0 ? "one-time-code" : "off"}
								// biome-ignore lint/a11y/noAutofocus: only if whoever uses it asks for it (screen with a single code)
								autoFocus={autoFocus && i === 0}
								placeholder="0"
								value={cell}
								disabled={disabled}
								required={required}
								onFocus={(e) => e.target.select()}
								onChange={(e) => {
									const text = e.target.value;
									if (text === "") {
										const next = [...cells];
										next[i] = "";
										commit(next);
									} else if (cell && text.length === 2) {
										// It was typed next to the digit that was already there: the new one stays.
										fill(i, text.replace(cell, ""));
									} else fill(i, text);
								}}
								// The same digit over itself: for React nothing changes, and the focus has to go on
								onInput={(e) => {
									if (cell && e.currentTarget.value === cell) fill(i, cell);
								}}
								onKeyDown={(e) => onKeyDown(i, e)}
								onPaste={(e) => onPaste(i, e)}
								className={cx(
									"block aspect-square w-full bg-primary p-0 text-center font-display leading-none font-medium text-brand-tertiary_alt outline-none transition-shadow duration-100 placeholder:text-placeholder disabled:cursor-not-allowed disabled:opacity-50",
									CELL[size],
									error ? BORDER_ERROR : BORDER,
								)}
							/>
						</span>
					</span>
				))}
				{name ? <input type="hidden" name={name} value={cells.join("")} disabled={disabled} /> : null}
			</fieldset>
		</FieldShell>
	);
}
