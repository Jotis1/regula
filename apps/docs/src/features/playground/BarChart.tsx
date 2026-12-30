// BarChart en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import { prepared, type Tweak } from "../../lib/playground";

export { BarChart as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	categories: {
		kind: "content",
		options: [
			prepared("Meses", ["Ago", "Sep", "Oct", "Nov", "Dic", "Ene"]),
			prepared("Categorías", [
				"Alquiler y suministros",
				"Comida",
				"Ocio",
				"Transporte",
				"Salud",
				"Suscripciones",
			]),
		],
	},
	series: {
		kind: "content",
		options: [
			prepared("Hogar y ocio", [
				{ name: "Hogar", data: [700, 700, 700, 720, 720, 740] },
				{ name: "Ocio", data: [190, 170, 210, 160, 320, 180] },
			]),
			prepared("Una sola serie", [{ name: "Gasto", data: [740, 390, 210, 160, 85, 48] }]),
			prepared("Cuatro series", [
				{ name: "Hogar", data: [700, 700, 700, 720, 720, 740] },
				{ name: "Comida", data: [380, 340, 410, 360, 460, 390] },
				{ name: "Ocio", data: [190, 170, 210, 160, 320, 180] },
				{ name: "Transporte", data: [60, 90, 70, 80, 50, 85] },
			]),
			prepared("Sin datos", []),
		],
	},
	format: {
		kind: "content",
		options: [
			prepared("Euros", { style: "currency", currency: "EUR" }),
			prepared("Horas", { style: "unit", unit: "hour" }),
		],
	},
};
