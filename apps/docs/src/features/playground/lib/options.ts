// Prepared values for the interactive examples: the code of a value is written from it, so the two never disagree.
import { type ContentOption, codeOfValue } from "../../../lib/playground";

/** A list or an object. Its icons go by their name. */
export const data = (label: string, value: unknown): ContentOption => ({
	label,
	value,
	code: codeOfValue(value),
});

/** Elements, with their JSX, written from the edge: the example adds the indent of its place. */
export const node = (
	label: string,
	value: unknown,
	code: string,
	imports?: ContentOption["imports"],
): ContentOption => ({ label, value, code, ...(imports ? { imports } : {}) });
