"use client";

import { type ComponentProps, type ElementType, type ReactNode, useContext } from "react";
import type { Messages } from "../messages/es.js";
import { percentSign } from "./format.js";
import { MessagesContext } from "./messages-context.js";
import { type Figure, isPhrase, type Phrase, tell, type Words } from "./tell.js";

// The pieces that read `RegulaMessages` for the components that a Server Component can also paint: there is no context
// there. They carry only their own text in Spanish, not the whole catalogue.

/** A text or a figure, in the language of the app. */
export function Said({ text }: { text: Words | Figure }) {
	return tell(text, useContext(MessagesContext));
}

type Open<P> = { [K in keyof P]: P[K] extends string | undefined ? P[K] | Phrase : P[K] };

/** An element or a client component with some of its texts (`aria-label`, `title`…) in the language of the app. */
export function Named<T extends ElementType>({ as, ...props }: { as: T } & Open<ComponentProps<T>>) {
	const messages = useContext(MessagesContext);
	const As: ElementType = as;
	const told = Object.entries(props).map(([key, value]) => [
		key,
		isPhrase(value) ? tell(value, messages) : value,
	]);
	return <As {...Object.fromEntries(told)} />;
}

/** The `locale` of a figure: its own or the one of the catalogue. */
export const useLocale = (own?: string) => {
	const messages = useContext(MessagesContext);
	return own ?? messages?.locale;
};

/** What goes after the figure of a percentage. */
export const PercentSign = ({ locale }: { locale?: string }) => percentSign(useLocale(locale));

/** For what is only painted in the browser and needs the text itself, to measure it or to pass it to a function. */
export function Telling({ children }: { children: (tell: (words: Words) => string) => ReactNode }) {
	const messages: Messages | undefined = useContext(MessagesContext);
	return children((words) => tell(words, messages));
}
