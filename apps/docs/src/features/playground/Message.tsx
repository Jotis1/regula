// Message en el ejemplo interactivo (un fichero por componente: design D4): la respuesta citada se elige entre
// opciones preparadas.
import { FileIcon } from "@untitledui/file-icons";
import type { Tweak } from "../../lib/playground";

export { Message as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	file: {
		kind: "content",
		options: [
			{
				label: "Con archivo",
				value: { name: "Presupuesto.pdf", size: "240 KB", icon: <FileIcon type="pdf" /> },
				code: '{ name: "Presupuesto.pdf", size: "240 KB", icon: <FileIcon type="pdf" /> }',
				imports: { "@untitledui/file-icons": ["FileIcon"] },
			},
		],
	},
	reply: {
		kind: "content",
		options: [
			{
				label: "Respuesta",
				value: "¿Hay algo por debajo de 200 €?",
				code: '"¿Hay algo por debajo de 200 €?"',
			},
		],
	},
};
