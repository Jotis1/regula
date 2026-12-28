// TextEditor en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";

export { TextEditor as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	onGenerate: {
		kind: "content",
		options: [{ label: "Con botón de generar", value: () => {}, code: "() => {}" }],
	},
};
