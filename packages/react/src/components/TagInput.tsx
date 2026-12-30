"use client";

import { type KeyboardEvent, type Ref, useId, useImperativeHandle, useRef, useState } from "react";
import { isComposing } from "../internal/composing.js";
import { cx } from "../internal/cx.js";
import {
	controlClasses,
	describedBy,
	type FieldProps,
	FieldShell,
	type FieldSize,
	nativeClasses,
} from "../internal/field.js";
import { useControllable } from "../internal/use-controllable.js";
import { useFormReset } from "../internal/use-form-reset.js";
import { useLeave } from "../internal/use-leave.js";
import { useMessages } from "./RegulaMessages.js";
import { Tag } from "./Tag.js";

export interface TagInputProps extends FieldProps {
	/** The tags (controlled). */
	value?: string[];
	/** The tags at the start (uncontrolled). */
	defaultValue?: string[];
	/** Called with all the tags when one is added or removed. */
	onChange?: (tags: string[]) => void;
	/**
	 * `inside`: the tags go in the field, before the text, and the field grows in height. `outside`: they go below the
	 * field.
	 * @default "inside"
	 */
	placement?: "inside" | "outside";
	/**
	 * Height: `sm` 36 - `md` 40 - `lg` 44, as long as the tags fit on one line.
	 * @default "md"
	 */
	size?: FieldSize;
	/**
	 * Box of several lines, like a `Textarea`: minimum height of 104px, the tags and the text flow together and a click
	 * anywhere focuses it.
	 * @default false
	 */
	multiline?: boolean;
	/** By default, "Añadir etiqueta". */
	placeholder?: string;
	/** Disables the control. */
	disabled?: boolean;
	/** Name of the field when the form is sent: one field goes for each tag. Read them with `formData.getAll(name)`. */
	name?: string;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the X of each tag. By default, "Quitar" and the tag. */
		remove?: (tag: string) => string;
	};
	/** Id of the control, for a `<label htmlFor>` to point at it. */
	id?: string;
	/** The element that takes the focus, to call `focus()` on it. */
	ref?: Ref<HTMLInputElement>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** Field that turns what is typed into tags on pressing Enter or comma, with no repeated or empty ones. */
export function TagInput({
	label,
	labelAside,
	required,
	hint,
	error,
	value,
	defaultValue = [],
	onChange,
	placement = "inside",
	size = "md",
	multiline = false,
	placeholder: placeholderProp,
	disabled,
	name,
	labels,
	id: givenId,
	className,
	ref,
}: TagInputProps) {
	const m = useMessages();
	const placeholder = placeholderProp ?? m.addTag;
	const autoId = useId();
	const id = givenId ?? autoId;
	const [tags, setTags] = useControllable(value, defaultValue, onChange);
	const [text, setText] = useState("");
	const input = useRef<HTMLInputElement>(null);
	useImperativeHandle(ref, () => input.current as HTMLInputElement, []);
	const inside = placement === "inside";

	const add = (written: string) => {
		// Pasted text can bring several tags: the comma separates them, as the key does
		const fresh = [...new Set(written.split(",").map((s) => s.trim()))].filter(
			(s) => s && !tags.includes(s),
		);
		setText("");
		if (fresh.length) setTags([...tags, ...fresh]);
	};
	const remove = (tag: string) => {
		setTags(tags.filter((t) => t !== tag));
		input.current?.focus();
	};
	const leave = useLeave(() => add(text));
	useFormReset(
		() => input.current,
		() => {
			setText("");
			if (value === undefined) setTags(defaultValue);
		},
	);
	const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (isComposing(e)) return;
		if (e.key === "Enter" || e.key === ",") {
			e.preventDefault();
			add(text);
		} else if (e.key === "Backspace" && text === "" && tags.length) {
			e.preventDefault();
			setTags(tags.slice(0, -1));
		}
	};

	const list = tags.length ? (
		<ul
			aria-label={typeof label === "string" ? label : undefined}
			aria-disabled={disabled || undefined}
			className={cx("m-0 flex min-w-0 max-w-full list-none flex-wrap gap-1.5 p-0", !inside && "mt-0.5")}
		>
			{tags.map((tag) => (
				<li key={tag} className="flex min-w-0">
					<Tag
						size="md"
						className="min-w-0"
						onRemove={disabled ? undefined : () => remove(tag)}
						labels={{ remove: (labels?.remove ?? m.removeNamed)(tag) }}
					>
						{tag}
					</Tag>
				</li>
			))}
		</ul>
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
			{/* biome-ignore lint/a11y/noStaticElementInteractions: the click only gives the focus to the field, which the keyboard already reaches */}
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: same: the keyboard reaches the field with Tab */}
			<div
				// Pressing the box or the X of a tag does not leave the field
				onMouseDown={(e) => {
					if (e.target !== input.current) e.preventDefault();
				}}
				onBlur={(e) => {
					if (!e.currentTarget.contains(e.relatedTarget)) leave();
				}}
				onClick={multiline ? () => input.current?.focus() : undefined}
				className={
					multiline
						? cx(
								controlClasses(undefined, error, disabled, true),
								"min-h-[104px] cursor-text flex-wrap content-start items-start gap-1.5 px-3.5 py-3",
							)
						: cx(
								controlClasses(size, error, disabled),
								inside && "flex-wrap gap-1.5",
								inside && tags.length && "pl-2",
							)
				}
			>
				{inside ? list : null}
				<input
					ref={input}
					id={id}
					value={text}
					placeholder={placeholder}
					disabled={disabled}
					required={required && tags.length === 0}
					// Some phone keyboards write the comma without telling its key
					onChange={(e) =>
						e.target.value.endsWith(",") ? add(e.target.value) : setText(e.target.value)
					}
					onKeyDown={onKeyDown}
					{...describedBy(id, { hint, error })}
					className={cx(nativeClasses(multiline ? "md" : size), "min-w-24", multiline && "py-px")}
				/>
				{name
					? tags.map((tag) => (
							<input key={tag} type="hidden" name={name} value={tag} disabled={disabled} />
						))
					: null}
			</div>
			{inside ? null : list}
		</FieldShell>
	);
}
