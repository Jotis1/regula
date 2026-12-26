// FieldGroup en el ejemplo interactivo (un fichero por componente: design D4): el contenido es un nodo, que se elige entre
// opciones preparadas.
import { Checkbox } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { FieldGroup as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			{
				label: "Casillas",
				value: (
					<>
						<Checkbox label="Correo" defaultChecked />
						<Checkbox label="Móvil" />
						<Checkbox label="Resumen semanal" />
					</>
				),
				code: [
					"<>",
					'\t<Checkbox label="Correo" defaultChecked />',
					'\t<Checkbox label="Móvil" />',
					'\t<Checkbox label="Resumen semanal" />',
					"</>",
				].join("\n"),
				imports: ["Checkbox"],
			},
		],
	},
};
