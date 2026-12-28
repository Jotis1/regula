// Testimonial en el ejemplo interactivo (un fichero por componente: design D4): la foto y las flechas son nodos o
// funciones, que se eligen entre opciones preparadas.
import type { Tweak } from "../../lib/playground";
import { HARBOUR, HILLS, photo } from "./lib/photos";

export { Testimonial as Component } from "@jotis-me/react";

const arrow = (code: string) => ({ label: "Con flechas", value: () => {}, code });

export const tweaks: Record<string, Tweak> = {
	image: {
		kind: "content",
		options: [
			photo("Foto", HARBOUR, "/fotos/puerto.jpg"),
			photo("Otra foto", HILLS, "/fotos/sierra.jpg"),
		],
	},
	onPrevious: { kind: "content", options: [arrow("() => show(current - 1)")] },
	onNext: { kind: "content", options: [arrow("() => show(current + 1)")] },
};
