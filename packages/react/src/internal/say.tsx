// The texts of a component that a Server Component can also paint: `say` picks one of the catalogue and `said` paints
// it. An attribute goes in a `Named`. What arrives in `labels` or in a prop of its own wins: `labels?.x ?? say("x")`.
import type { ReactNode } from "react";
import { es, type Messages } from "../messages/es.js";
import { Said } from "./said.js";
import { type Figure, isPhrase, type Phrase, tell, type Words } from "./tell.js";

type Keys<T> = {
	[K in keyof T & string]: T[K] extends string | ((...args: never[]) => string)
		? K
		: T[K] extends readonly unknown[]
			? never
			: `${K}.${Keys<T[K]>}`;
}[keyof T & string];

type At<T, K> = K extends `${infer Group}.${infer Rest}`
	? Group extends keyof T
		? At<T[Group], Rest>
		: never
	: K extends keyof T
		? T[K]
		: never;

type Data<A> = A extends string ? A | Phrase | Figure : A;
type DataOf<F> = F extends (...args: infer A) => string ? { [I in keyof A]: Data<A[I]> } : [];

/** A text of the catalogue, by its key (`close`, `chatMessage.read`), with its data. */
export function say<K extends Keys<Messages>>(of: K, ...args: DataOf<At<Messages, K>>): Phrase {
	const phrase: Phrase = { of, args: args as unknown[], es: "" };
	return { ...phrase, es: tell(phrase, es) };
}

/** Paints a text of the catalogue. What comes from the app goes as it is, without a client piece. */
export const said = (text: ReactNode | Phrase): ReactNode => (isPhrase(text) ? <Said text={text} /> : text);

/** `said` for the `label` of a `Button` with `iconOnly`, which paints it inside: it takes a node, though its type is a text. */
export const saidLabel = (text: Words) => said(text) as string;

/** A phrase for a prop of the package that is a text and ends up in a `Named`: `label` of `CloseButton`, `alt` of `Avatar`. */
export const asText = (text: Words) => text as string;
