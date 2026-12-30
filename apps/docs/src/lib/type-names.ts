// What the pages and the reader of types share, without the TypeScript compiler.

/** In `accepts`, the object that has the `fields`. */
export const OBJECT = "{ ... }";

/** Anchor of a type in the page of a component. */
export const typeId = (name: string) => `tipo-${name.toLowerCase()}`;

/** The names of types in a written type, without what is between quotes nor what TypeScript already has. */
export const namesIn = (text: string) =>
	[...text.replace(/"[^"]*"/g, "").matchAll(/\b(?!(?:Omit|Pick|Partial|Record)\b)[A-Z]\w+/g)].map(
		([name]) => name,
	);
