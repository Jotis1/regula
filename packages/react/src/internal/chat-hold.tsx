"use client";

import { type HTMLAttributes, type ReactNode, useState } from "react";
import type { ChatMessage } from "./chat-line.js";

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
	const messages = held ? hold(held, given) : given;
	return children(messages, messages.at(-1) !== given.at(-1), {
		onPointerEnter: (e) => e.pointerType === "mouse" && setHeld(given),
		onPointerLeave: (e) => !e.currentTarget.querySelector(":focus-visible") && setHeld(undefined),
		onFocus: (e) => !held && e.target.matches(":focus-visible") && setHeld(given),
		onBlur: ({ currentTarget: box, relatedTarget: next }) =>
			!box.contains(next) && !box.matches(":hover") && setHeld(undefined),
	});
}
