"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";
import { es, type Messages } from "../messages/es.js";

const MessagesContext = createContext<Messages>(es);

export interface RegulaMessagesProps {
	/**
	 * Textos que sustituyen a los del catálogo `es`: un catálogo entero de otro idioma o solo las claves que cambian.
	 * Lo que no venga sigue en español.
	 */
	messages: Partial<Messages>;
	children: ReactNode;
}

/**
 * Cambia los textos que traen los componentes de cliente que tiene debajo: para poner una app en otro idioma o
 * cambiar un texto en toda ella. Los Server Components no lo ven: a esos se les pasa `labels`.
 */
export function RegulaMessages({ messages, children }: RegulaMessagesProps) {
	const parent = useContext(MessagesContext);
	const value = useMemo(() => ({ ...parent, ...messages }), [parent, messages]);
	return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
}

/** The catalog of the nearest `RegulaMessages`, or `es` without one. Client components only. */
export function useMessages(): Messages {
	return useContext(MessagesContext);
}

/** The catalog with a component's `labels` on top: `labels`, then the provider, then `es`. */
export function useLabels(labels?: Partial<Messages>): Messages {
	const messages = useMessages();
	return labels ? { ...messages, ...labels } : messages;
}
