"use client";

import { Command, FaceSmile, Microphone02, Paperclip, Send01 } from "@untitledui/icons";
import { Children, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { useControllable } from "../internal/use-controllable.js";
import { Button } from "./Button.js";
import { useMessages } from "./RegulaMessages.js";

export type MessageInputVariant = "minimal" | "textarea" | "advanced";

/** The texts that the component brings, to replace or translate them. */
export interface MessageInputLabels {
	/** Text or accessible name of the send button. @default "Enviar" */
	send: string;
	/** Text or accessible name of the attach button. @default "Adjuntar archivo" */
	attach: string;
	/** Accessible name of the microphone button. @default "Dictar con la voz" */
	voice: string;
	/** Accessible name of the emoji button. @default "Añadir un emoji" */
	emoji: string;
	/** Text of the shortcuts button. @default "Atajos" */
	shortcuts: string;
}

export interface MessageInputProps {
	/** It is also the accessible name of the field if you do not pass `aria-label`. */
	placeholder?: string;
	/** The text of the field. With it, the app holds it: it also has to empty it when `onChange` says so. */
	value?: string;
	/** The text it starts with, such as a draft. */
	defaultValue?: string;
	/** Called with the text at each change, and with an empty one after sending. */
	onChange?: (text: string) => void;
	/**
	 * What goes with the message, over the text: files, images... With it, it can be sent without writing anything. The
	 * app draws it, takes it out and empties it after sending.
	 */
	attachments?: ReactNode;
	/**
	 * Receives the text without spaces at the sides, empty if there are only `attachments`. Enter sends and Shift+Enter
	 * breaks the line; on a touch screen, Enter breaks the line and the button sends.
	 */
	onSend?: (text: string) => void;
	/** With this prop, the attach button appears. */
	onAttach?: () => void;
	/** Disables the control. */
	disabled?: boolean;
	// Figma `Message action`, `9206:602532`
	/**
	 * How big the box is, and its buttons. Without it, a box of two lines with the buttons to attach and send below.
	 * - `minimal`: one line, with the send button beside it. It has no button to attach.
	 * - `textarea`: a taller box with the microphone above, and attach, emoji and send below.
	 * - `advanced`: the tallest one, with a bar below: `toolbar` (such as a model picker), shortcuts, attach and send.
	 */
	variant?: MessageInputVariant;
	/** With it, the microphone button (`textarea` and `advanced`). */
	onVoice?: () => void;
	/** With it, the emoji button (`textarea`). */
	onEmoji?: () => void;
	/** With it, the "Atajos" button (`advanced`). */
	onShortcuts?: () => void;
	/** On the left of the bar of `advanced`, such as the person or model picker. */
	toolbar?: ReactNode;
	/** The texts that the component brings, to replace or translate them. */
	labels?: Partial<MessageInputLabels>;
	/** Accessible name of the field. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const FRAME =
	"rounded-lg bg-primary font-body shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] focus-within:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)]";
const FIELD =
	"resize-none border-0 bg-transparent p-0 font-body text-md text-primary outline-none placeholder:text-placeholder disabled:cursor-not-allowed";
const TEXT_ACTION =
	"inline-flex cursor-pointer items-center gap-1 rounded-md border-0 bg-transparent px-1.5 py-1 font-body text-xs font-semibold text-tertiary hover:bg-primary_hover hover:text-tertiary_hover focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed [&_svg]:text-fg-quaternary";

/** Caja para escribir y enviar un mensaje, con botón de adjuntar opcional. */
export function MessageInput({
	placeholder: placeholderProp,
	value,
	defaultValue = "",
	onChange,
	attachments,
	onSend,
	onAttach,
	disabled,
	variant,
	onVoice,
	onEmoji,
	onShortcuts,
	toolbar,
	labels,
	"aria-label": ariaLabel,
	className,
}: MessageInputProps) {
	const m = useMessages();
	const placeholder = placeholderProp ?? m.writeMessage;
	const sendLabel = labels?.send ?? m.send;
	const attachLabel = labels?.attach ?? m.attach;
	const [text, setText] = useControllable(value, defaultValue, onChange);
	const files = Children.toArray(attachments).length > 0;
	const empty = !text.trim() && !files;
	const t = { ...m.messageInput, ...labels };
	const send = () => {
		if (disabled || empty) return;
		onSend?.(text.trim());
		setText("");
	};
	const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
		// Con un método de entrada (IME) a medias, Enter confirma la palabra, no envía
		if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
			// On a touch screen there is no Shift at hand, and Enter is the only way to break the line
			if (window.matchMedia?.("(any-pointer: fine)").matches === false) return;
			e.preventDefault();
			send();
		}
	};
	// An invisible copy of the text in the same cell gives the height, up to eight lines: it grows without measuring
	const field = (rows: number, extra?: string) => (
		<div
			data-text={`${text} `}
			className="grid min-w-0 flex-1 after:invisible after:max-h-48 after:overflow-hidden after:text-md after:break-words after:whitespace-pre-wrap after:content-[attr(data-text)] after:[grid-area:1/1]"
		>
			<textarea
				rows={rows}
				value={text}
				placeholder={placeholder}
				aria-label={ariaLabel ?? placeholder ?? m.message}
				disabled={disabled}
				onChange={(e) => setText(e.target.value)}
				onKeyDown={onKeyDown}
				className={cx(FIELD, "min-w-0 [grid-area:1/1]", extra)}
			/>
		</div>
	);
	const attached = files ? <div className="flex min-w-0 flex-wrap gap-2">{attachments}</div> : null;
	const voice = onVoice ? (
		<Button
			hierarchy="tertiary"
			size="xs"
			iconOnly={<Microphone02 size={16} />}
			label={t.voice}
			disabled={disabled}
			onClick={onVoice}
		/>
	) : null;

	if (variant === "minimal")
		return (
			<div className={cx("flex items-end gap-3", disabled && "opacity-50", className)}>
				<div className={cx(FRAME, "flex min-w-0 flex-1 flex-col gap-2 px-3.5 py-2.5")}>
					{attached}
					{field(1, "leading-6")}
				</div>
				<Button
					hierarchy="secondary"
					size="lg"
					iconOnly={Send01}
					label={sendLabel}
					disabled={disabled || empty}
					onClick={send}
				/>
			</div>
		);

	if (variant === "textarea")
		return (
			<div
				className={cx(
					FRAME,
					"flex flex-col gap-2 px-3.5 pt-3 pb-3",
					disabled && "opacity-50",
					className,
				)}
			>
				{attached}
				<div className="flex items-start gap-2">
					{field(3)}
					{voice}
				</div>
				<div className="flex items-center justify-end gap-1">
					{onAttach ? (
						<Button
							hierarchy="tertiary"
							size="xs"
							iconOnly={Paperclip}
							label={attachLabel}
							disabled={disabled}
							onClick={onAttach}
						/>
					) : null}
					{onEmoji ? (
						<Button
							hierarchy="tertiary"
							size="xs"
							iconOnly={<FaceSmile size={16} />}
							label={t.emoji}
							disabled={disabled}
							onClick={onEmoji}
						/>
					) : null}
					<Button
						hierarchy="link-color"
						size="sm"
						disabled={disabled || empty}
						onClick={send}
						className="ml-2"
					>
						{sendLabel}
					</Button>
				</div>
			</div>
		);

	if (variant === "advanced")
		return (
			<div
				className={cx(
					FRAME,
					// The border goes over the content too: the background of the bar would cover it
					"relative flex flex-col overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--border-primary)] after:content-[''] focus-within:after:shadow-[inset_0_0_0_2px_var(--border-brand)]",
					disabled && "opacity-50",
					className,
				)}
			>
				{attached ? <div className="px-3.5 pt-3">{attached}</div> : null}
				<div className="flex items-start gap-2 px-3.5 pt-3 pb-2">
					{field(4)}
					{voice}
				</div>
				<div className="flex items-center justify-between gap-2 bg-secondary px-3 py-1.5 shadow-[inset_0_1px_0_var(--border-secondary)]">
					<div className="flex min-w-0 items-center">{toolbar}</div>
					<div className="flex items-center gap-1">
						{onShortcuts ? (
							<button
								type="button"
								onClick={onShortcuts}
								disabled={disabled}
								className={TEXT_ACTION}
							>
								<Command size={14} />
								{t.shortcuts}
							</button>
						) : null}
						{onAttach ? (
							<button
								type="button"
								onClick={onAttach}
								disabled={disabled}
								className={TEXT_ACTION}
							>
								<Paperclip size={14} />
								{attachLabel}
							</button>
						) : null}
						<Button
							size="xs"
							iconOnly={Send01}
							label={sendLabel}
							disabled={disabled || empty}
							onClick={send}
						/>
					</div>
				</div>
			</div>
		);

	return (
		<div
			className={cx(
				"flex flex-col gap-2 rounded-lg bg-primary pt-3 pr-3 pb-2 pl-3.5 font-body shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] focus-within:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)]",
				disabled && "opacity-50",
				className,
			)}
		>
			{attached}
			<div className="flex p-0.5">{field(2)}</div>
			<div className="flex items-center justify-end gap-1">
				{onAttach ? (
					<Button
						hierarchy="tertiary"
						size="sm"
						iconOnly={Paperclip}
						label={attachLabel}
						disabled={disabled}
						onClick={onAttach}
					/>
				) : null}
				<Button size="sm" iconTrailing={Send01} disabled={disabled || empty} onClick={send}>
					{sendLabel}
				</Button>
			</div>
		</div>
	);
}
