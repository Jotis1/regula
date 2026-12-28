// StreamPoll en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";
import { data } from "./lib/options";

export { StreamPoll as Component } from "@jotis-me/react";

// `users` is only seen in a prediction. The winner is chosen by its `id`, so both lists have the two of its control
const TWO = [
	{ id: "si", label: "Sí", votes: 12, users: 4 },
	{ id: "no", label: "Ni loco", votes: 30, users: 9 },
];

export const tweaks: Record<string, Tweak> = {
	options: {
		kind: "content",
		options: [
			data("Dos respuestas", TWO),
			data("Cuatro respuestas", [
				...TWO,
				{ id: "luego", label: "Mejor luego", votes: 8, users: 3 },
				{ id: "tu", label: "Entra tú primero", votes: 21, users: 7 },
			]),
			data("Sin votos", [
				{ id: "si", label: "Sí", votes: 0 },
				{ id: "no", label: "Ni loco", votes: 0 },
			]),
		],
	},
};
