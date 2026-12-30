"use client";

import { type HTMLAttributes, type ReactNode, useRef, useState } from "react";
import type { ChatMessage } from "./chat-line.js";
import { useFocusGone } from "./use-focus-gone.js";

/**
 * The messages that were in view when somebody came in to choose one, as the app has them now. The oldest ones that the
 * app no longer keeps stay, and one that is missing among the others was deleted: it goes.
 */
function hold(held: ChatMessage[], messages: ChatMessage[]) {
	const now = new Map(messages.map((m) => [m.id, m]));
	const kept = held.findIndex((m) => m.id != null && now.has(m.id));
	return held.flatMap((m, i) => (m.id == null || kept < 0 || i < kept ? m : (now.get(m.id) ?? [])));
}

/**
 * Stops the chat with the mouse over it or the keyboard inside: a message would move away just before it is chosen. Only
 * for `onSelect`, so that a chat of an overlay still needs no JavaScript.
 */
export function ChatHold({
	messages: given,
	children,
}: {
	messages: ChatMessage[];
	/** `waiting`: there are new messages that are not in view. */
	children: (
		messages: ChatMessage[],
		waiting: boolean,
		handlers: HTMLAttributes<HTMLDivElement>,
	) => ReactNode;
}) {
	const [held, setHeld] = useState<ChatMessage[]>();
	const [focused, setFocused] = useState<Element>();
	const box = useRef<HTMLElement>(null);
	// The message with the focus was deleted
	useFocusGone(focused, () => {
		setFocused(undefined);
		if (!box.current?.matches(":hover")) setHeld(undefined);
	});
	const messages = held ? hold(held, given) : given;
	return children(messages, messages.at(-1) !== given.at(-1), {
		onPointerEnter: (e) => e.pointerType === "mouse" && setHeld(given),
		onPointerLeave: (e) => !e.currentTarget.querySelector(":focus-visible") && setHeld(undefined),
		onFocus: (e) => {
			if (!e.target.matches(":focus-visible")) return;
			box.current = e.currentTarget;
			setFocused(e.target);
			if (!held) setHeld(given);
		},
		onBlur: ({ currentTarget, relatedTarget: next }) => {
			if (currentTarget.contains(next)) return;
			setFocused(undefined);
			if (!currentTarget.matches(":hover")) setHeld(undefined);
		},
	});
}
