"use client";

import { type ReactNode, useContext, useMemo } from "react";
import { MessagesContext } from "../internal/messages-context.js";
import { es, type Messages, type MessagesOverride } from "../messages/es.js";

/** `over` on top of `base`, and inside each group (`colorPicker`, `table`…) key by key. */
function merge(base: Messages, over: MessagesOverride): Messages {
	const out: Record<string, unknown> = { ...base };
	for (const [key, value] of Object.entries(over)) {
		if (value === undefined) continue;
		const group = typeof value === "object" && !Array.isArray(value);
		out[key] = group ? { ...(out[key] as object), ...value } : value;
	}
	return out as Messages;
}

export interface RegulaMessagesProps {
	/**
	 * Texts that replace the ones of the `es` catalogue: a whole catalogue in another language or only the keys that
	 * change. What is left out stays in Spanish. With `locale`, the format of dates and numbers of the calendars,
	 * `NumberInput` and `ColorPicker` changes too.
	 */
	messages: MessagesOverride;
	/** The app, or the part of it whose texts change. */
	children: ReactNode;
}

/**
 * Cambia los textos que traen los componentes de cliente que tiene debajo: para poner una app en otro idioma o
 * cambiar un texto en toda ella. Los Server Components no lo ven: a esos se les pasa `labels` o su prop.
 */
export function RegulaMessages({ messages, children }: RegulaMessagesProps) {
	const parent = useMessages();
	const value = useMemo(() => merge(parent, messages), [parent, messages]);
	return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
}

/** The catalog of the nearest `RegulaMessages`, or `es` without one. Client components only. */
export const useMessages = (): Messages => useContext(MessagesContext) ?? es;
