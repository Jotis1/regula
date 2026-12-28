// Notification en el ejemplo interactivo (un fichero por componente: design D4): la imagen y las acciones se eligen entre
// opciones preparadas.
import { Button } from "@jotis-me/react";
import { prepared, type Tweak } from "../../lib/playground";
import { PHOTOS } from "../visual/photos";

export { Notification as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	image: {
		kind: "content",
		options: [{ label: "Una foto", value: PHOTOS[0]?.src, code: '"/fotos/puerto.jpg"' }],
	},
	time: { kind: "content", options: [prepared("Hace 2 min", "Hace 2 min")] },
	actions: {
		kind: "content",
		options: [
			{
				label: "Reintentar",
				value: (
					<Button hierarchy="link-color" size="sm">
						Reintentar
					</Button>
				),
				code: '<Button hierarchy="link-color" size="sm">Reintentar</Button>',
				imports: ["Button"],
			},
		],
	},
};
