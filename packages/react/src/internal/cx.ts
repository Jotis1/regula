import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge has to know which of the theme's own names are text sizes and shadows; if not, it would treat
// `text-display-sm` as a color and remove it when joining it with `text-primary`.
const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			text: [
				"display-xs",
				"display-sm",
				"display-md",
				"display-lg",
				"display-xl",
				"display-2xl",
				"code-sm",
				"code-xs",
			],
			shadow: ["xs-skeuomorphic", "focus-ring", "focus-ring-error"],
			font: ["body", "display", "mono"],
		},
	},
});

/** Joins classes and resolves Tailwind conflicts: the last one wins, so the consumer's `className` rules. */
export function cx(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
