// StreamCounter en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";
import { data } from "./lib/options";

export { StreamCounter as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			data("Dos contadores", [
				{ label: "Muertes", value: 37 },
				{ label: "Sustos", value: 12 },
			]),
			data("Uno solo", [{ label: "Muertes", value: 37 }]),
			data("Cifras grandes", [
				{ label: "Pasos", value: 128400 },
				{ label: "Caídas", value: 1284 },
			]),
		],
	},
};
