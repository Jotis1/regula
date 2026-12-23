// Modal en el ejemplo interactivo (un fichero por componente: design D4): las acciones son nodos, que se eligen entre
// opciones preparadas.
import { Button } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export { Modal as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	actions: {
		kind: "content",
		options: [
			{
				label: "Cancelar y eliminar",
				value: (
					<>
						<Button hierarchy="secondary">Cancelar</Button>
						<Button destructive>Eliminar</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary">Cancelar</Button>',
					"\t<Button destructive>Eliminar</Button>",
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
			{
				label: "Solo aceptar",
				value: <Button>Aceptar</Button>,
				code: "<Button>Aceptar</Button>",
				imports: ["Button"],
			},
		],
	},
};
