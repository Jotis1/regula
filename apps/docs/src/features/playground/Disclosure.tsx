// Disclosure en el ejemplo interactivo (un fichero por componente: design D4): lo de la derecha del título es un nodo, que se
// elige entre opciones preparadas.
import { Badge } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { Disclosure as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	aside: {
		kind: "content",
		options: [
			{
				label: "Insignia",
				value: <Badge size="sm">Nuevo</Badge>,
				code: '<Badge size="sm">Nuevo</Badge>',
				imports: ["Badge"],
			},
			{ label: "Texto", value: "4 cosas", code: '"4 cosas"' },
		],
	},
};
