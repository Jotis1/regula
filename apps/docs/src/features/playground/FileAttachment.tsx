// FileAttachment en el ejemplo interactivo (un fichero por componente: design D4): el icono es un nodo, que se elige entre
// opciones preparadas.
import { FileIcon } from "@untitledui/file-icons";
import type { Tweak } from "../../lib/playground";

export { FileAttachment as Component } from "@jotis-me/react";

const icon = (label: string, type: "pdf" | "jpg" | "xlsx") => ({
	label,
	value: <FileIcon type={type} />,
	code: `<FileIcon type="${type}" />`,
	imports: { "@untitledui/file-icons": ["FileIcon"] },
});

export const tweaks: Record<string, Tweak> = {
	name: { kind: "text" },
	detail: { kind: "text" },
	icon: {
		kind: "content",
		options: [icon("PDF", "pdf"), icon("Imagen", "jpg"), icon("Hoja de cálculo", "xlsx")],
	},
};
