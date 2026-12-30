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
	 * `inside`: las etiquetas van en el campo, delante del texto, y el campo crece en alto.
	 * `outside`: van debajo del campo.
	 * @default "inside"
	 */
	placement?: "inside" | "outside";
	/**
	 * Alto: `sm` 36 - `md` 40 - `lg` 44, mientras las etiquetas quepan en una línea.
	 * @default "md"
	 */
	size?: FieldSize;
	/**
	 * Caja de varias líneas, como un `Textarea`: alto mínimo de 104px, las etiquetas y el texto fluyen juntos y un clic en
	 * cualquier parte la enfoca. Es lo que usa `Textarea` con `tags`.
	 * @default false
	 */
	multiline?: boolean;
	/** Por defecto, "Añadir etiqueta". */
	placeholder?: string;
	/** Disables the control. */
	disabled?: boolean;
	/** Nombre del campo al enviar el formulario: va un campo por etiqueta. Se leen con `formData.getAll(name)`. */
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

/** Campo que convierte lo escrito en etiquetas al pulsar Enter o coma, sin repetidas ni vacías. */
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
			{/* biome-ignore lint/a11y/noStaticElementInteractions: el clic solo da el foco al campo, que ya se alcanza con el teclado */}
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: ídem: el teclado llega al campo con Tab */}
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
