"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";
import { es, type Messages, type MessagesOverride } from "../messages/es.js";

const MessagesContext = createContext<Messages>(es);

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
	 * Textos que sustituyen a los del catálogo `es`: un catálogo entero de otro idioma o solo las claves que cambian.
	 * Lo que no venga sigue en español. Con `locale` cambia también el formato de fechas y números de los calendarios,
	 * `NumberInput` y `ColorPicker`.
	 */
	messages: MessagesOverride;
	/** La app, o la parte de ella que cambia de textos. */
	children: ReactNode;
}

/**
 * Cambia los textos que traen los componentes de cliente que tiene debajo: para poner una app en otro idioma o
 * cambiar un texto en toda ella. Los Server Components no lo ven: a esos se les pasa `labels` o su prop.
 */
export function RegulaMessages({ messages, children }: RegulaMessagesProps) {
	const parent = useContext(MessagesContext);
	const value = useMemo(() => merge(parent, messages), [parent, messages]);
	return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
}

/** The catalog of the nearest `RegulaMessages`, or `es` without one. Client components only. */
export const useMessages = (): Messages => useContext(MessagesContext);
