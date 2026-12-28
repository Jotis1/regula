// ExampleCard en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { Button } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { node } from "./lib/options";

export { ExampleCard as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			node("Un botón", <Button>Guardar</Button>, "<Button>Guardar</Button>", ["Button"]),
			node(
				"Dos botones iguales",
				<div className="flex flex-wrap gap-2">
					<Button>Guardar</Button>
					<Button>Enviar</Button>
				</div>,
				`<div className="flex flex-wrap gap-2">
	<Button>Guardar</Button>
	<Button>Enviar</Button>
</div>`,
				["Button"],
			),
		],
	},
};
