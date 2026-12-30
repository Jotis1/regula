// ActivityGauge in the interactive example: one file per component so that each page loads only its own (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { ActivityGauge as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	data: {
		kind: "content",
		options: [
			prepared("Tres anillos", [
				{ name: "Mover", value: 320, max: 400 },
				{ name: "Ejercicio", value: 24, max: 30 },
				{ name: "Pie", value: 9, max: 12 },
			]),
			prepared("Dos anillos", [
				{ name: "Móvil", value: 72 },
				{ name: "Ordenador", value: 28 },
			]),
			prepared("Un anillo", [{ name: "Pasos", value: 7800, max: 10000 }]),
		],
	},
};
