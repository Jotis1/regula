// ImageViewer en el ejemplo interactivo (un fichero por componente: design D4): el contenido es un nodo, que se elige entre
// opciones preparadas.

import type { Tweak } from "../../lib/playground";
import { PHOTOS } from "./lib/landscapes";

export { ImageViewer as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	onClose: { kind: "content", options: [{ label: "Con cerrar", value: () => {}, code: "() => {}" }] },
	images: {
		kind: "content",
		options: [
			{
				label: "Tres imágenes",
				value: PHOTOS,
				code: [
					"[",
					'\t{ src: "/fotos/puerto.jpg", alt: "El puerto al amanecer", caption: "Lunes, 7:40" },',
					'\t{ src: "/fotos/sierra.jpg", alt: "La sierra por la tarde" },',
					'\t{ src: "/fotos/cuaderno.jpg", alt: "Un cuaderno y un café junto a la ventana" },',
					"]",
				].join("\n"),
			},
			{
				label: "Una imagen",
				value: PHOTOS.slice(0, 1),
				code: '[{ src: "/fotos/puerto.jpg", alt: "El puerto al amanecer", caption: "Lunes, 7:40" }]',
			},
		],
	},
};
