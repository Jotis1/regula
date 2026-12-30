// TextEditor in the interactive example: one file per component, so that each page only loads its own (design D4).
import type { Tweak } from "../../lib/playground";

export { TextEditor as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	onGenerate: {
		kind: "content",
		options: [{ label: "Con botón de generar", value: () => {}, code: "() => {}" }],
	},
};
