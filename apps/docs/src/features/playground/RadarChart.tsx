// RadarChart en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { RadarChart as Component } from "@jotis-me/react";

const THIS_WEEK = { name: "Esta semana", data: [820, 560, 380, 520, 440, 900, 300] };

export const tweaks: Record<string, Tweak> = {
	series: {
		kind: "content",
		options: [
			prepared("Dos semanas", [
				THIS_WEEK,
				{ name: "La anterior", data: [360, 700, 520, 760, 560, 480, 680] },
			]),
			prepared("Una semana", [THIS_WEEK]),
			prepared("Con un día sin datos", [
				{ name: "Esta semana", data: [820, 560, null, 520, 440, 900, 300] },
			]),
			prepared("Sin datos", []),
		],
	},
};
