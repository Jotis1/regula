// Prepared values for the interactive examples: the code of a value is written from it, so the two never disagree.
import type { ContentOption } from "../../../lib/playground";

/** A list or an object. Its icons go by their name. */
export { prepared as data } from "../../../lib/playground";

/** Elements, with their JSX, written from the edge: the example adds the indent of its place. */
export const node = (
	label: string,
	value: unknown,
	code: string,
	imports?: ContentOption["imports"],
): ContentOption => ({ label, value, code, ...(imports ? { imports } : {}) });
